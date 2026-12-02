import { createClient } from "@supabase/supabase-js";

export async function POST(request) {
  const token = request.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) return Response.json({ error: "Not logged in" }, { status: 401 });

  const { address, phone } = await request.json();
  if (!address?.trim() || !phone?.trim()) {
    return Response.json({ error: "Address and phone are required" }, { status: 400 });
  }

  // Supabase client acting as the logged-in user (so RLS applies)
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    { global: { headers: { Authorization: `Bearer ${token}` } } }
  );

  const { data: userData } = await supabase.auth.getUser(token);
  const user = userData?.user;
  if (!user) return Response.json({ error: "Invalid session" }, { status: 401 });

  // 1. Read cart
  const { data: cart, error: cartError } = await supabase
    .from("cart_items")
    .select("id, quantity, product_id, products(name, price, stock)");
  if (cartError) return Response.json({ error: cartError.message }, { status: 500 });
  if (!cart || cart.length === 0) return Response.json({ error: "Cart is empty" }, { status: 400 });

  // 2. Check stock
  for (const item of cart) {
    if (item.quantity > item.products.stock) {
      return Response.json(
        { error: `${item.products.name} only has ${item.products.stock} left` },
        { status: 400 }
      );
    }
  }

  const total = cart.reduce((sum, i) => sum + Number(i.products.price) * i.quantity, 0);

  // 3. Create order
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({ user_id: user.id, total, address, phone })
    .select()
    .single();
  if (orderError) return Response.json({ error: orderError.message }, { status: 500 });

  // 4. Save order items
  const { error: itemsError } = await supabase.from("order_items").insert(
    cart.map((i) => ({
      order_id: order.id,
      product_id: i.product_id,
      quantity: i.quantity,
      price: i.products.price,
    }))
  );
  if (itemsError) return Response.json({ error: itemsError.message }, { status: 500 });

  // 5. Reduce stock
  for (const i of cart) {
    await supabase
      .from("products")
      .update({ stock: i.products.stock - i.quantity })
      .eq("id", i.product_id);
  }

  // 6. Clear cart
  await supabase.from("cart_items").delete().eq("user_id", user.id);

  return Response.json({ orderId: order.id, total });
}