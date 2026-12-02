"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useApp } from "@/components/Providers";

export default function CartPage() {
  const { user, loading: authLoading, refreshCart } = useApp();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadCart() {
    const { data } = await supabase
      .from("cart_items")
      .select("id, quantity, products(id, name, price, image_url, stock)")
      .order("id");
    setItems(data || []);
    setLoading(false);
    refreshCart();
  }

  useEffect(() => {
    if (!authLoading && user) loadCart();
    if (!authLoading && !user) setLoading(false);
  }, [authLoading, user]);

  async function changeQty(item, newQty) {
    if (newQty < 1) return removeItem(item.id);
    if (newQty > item.products.stock) return alert("Not enough stock");
    await supabase.from("cart_items").update({ quantity: newQty }).eq("id", item.id);
    loadCart();
  }

  async function removeItem(id) {
    await supabase.from("cart_items").delete().eq("id", id);
    loadCart();
  }

  const total = items.reduce((sum, i) => sum + Number(i.products.price) * i.quantity, 0);

  if (authLoading || loading) return <p className="text-zinc-400">Loading cart...</p>;
  if (!user)
    return (
      <p className="text-zinc-400">
        Please <Link href="/login" className="text-orange-400">log in</Link> to view your cart.
      </p>
    );

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {items.length === 0 ? (
        <p className="text-zinc-400">
          Your cart is empty. <Link href="/" className="text-orange-400">Browse the menu</Link>
        </p>
      ) : (
        <>
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
                <img src={item.products.image_url} alt={item.products.name} className="h-20 w-20 rounded-xl object-cover" />
                <div className="flex-1">
                  <h3 className="font-bold">{item.products.name}</h3>
                  <p className="text-sm text-orange-400">Rs. {Number(item.products.price)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => changeQty(item, item.quantity - 1)} className="h-8 w-8 rounded-lg border border-zinc-700 hover:bg-zinc-800">−</button>
                  <span className="w-6 text-center">{item.quantity}</span>
                  <button onClick={() => changeQty(item, item.quantity + 1)} className="h-8 w-8 rounded-lg border border-zinc-700 hover:bg-zinc-800">+</button>
                </div>
                <button onClick={() => removeItem(item.id)} className="text-sm text-red-400 hover:underline">Remove</button>
              </div>
            ))}
          </div>
          <div className="mt-8 flex items-center justify-between rounded-2xl border border-zinc-800 p-6">
            <span className="text-xl">Total: <b className="text-orange-400">Rs. {total}</b></span>
            <Link href="/checkout" className="rounded-xl bg-orange-500 px-6 py-3 font-bold text-black hover:bg-orange-400">
              Checkout →
            </Link>
          </div>
        </>
      )}
    </div>
  );
}