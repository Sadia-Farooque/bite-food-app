"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { supabase } from "@/lib/supabase";
import { useApp } from "@/components/Providers";
import FoodModal from "@/components/FoodModal";

const Hero3D = dynamic(() => import("@/components/Hero3D"), { ssr: false });

export default function HomePage() {
  const router = useRouter();
  const { user, refreshCart } = useApp();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [message, setMessage] = useState("");
  const [viewing, setViewing] = useState(null);

  useEffect(() => {
    supabase
      .from("products")
      .select("*")
      .order("id")
      .then(({ data, error }) => {
        if (error) setError(error.message);
        else setProducts(data || []);
        setLoading(false);
      });
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(products.map((p) => p.category).filter(Boolean))],
    [products]
  );

  const filtered = products.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  function flash(text) {
    setMessage(text);
    setTimeout(() => setMessage(""), 2000);
  }

  async function addToCart(product) {
    if (!user) return router.push("/login");

    const { data: existing } = await supabase
      .from("cart_items")
      .select("id, quantity")
      .eq("product_id", product.id)
      .maybeSingle();

    let result;
    if (existing) {
      if (existing.quantity >= product.stock) return flash("No more stock available");
      result = await supabase
        .from("cart_items")
        .update({ quantity: existing.quantity + 1 })
        .eq("id", existing.id);
    } else {
      result = await supabase.from("cart_items").insert({ product_id: product.id, quantity: 1 });
    }

    if (result.error) return flash(result.error.message);
    flash(`${product.name} added to cart 🛒`);
    refreshCart();
  }

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-br from-orange-500/20 via-zinc-900 to-zinc-950 p-8 md:p-14 mb-10">
        <div className="relative z-10 max-w-xl">
          <p className="text-orange-400 font-semibold mb-2">Hot. Fresh. Fast.</p>
          <h1 className="text-4xl md:text-6xl font-black leading-tight">
            Cravings delivered in <span className="text-orange-500">minutes.</span>
          </h1>
          <p className="mt-4 text-zinc-400">
            Burgers, pizza, wraps and more, from our kitchen to your door.
          </p>
          <a href="#menu" className="inline-block mt-6 rounded-xl bg-orange-500 px-6 py-3 font-bold text-black hover:bg-orange-400">
            Order now
          </a>
        </div>
        <div className="absolute inset-y-0 right-0 w-1/2 hidden md:block">
          <Hero3D />
        </div>
      </section>

      {/* FILTERS */}
      <section id="menu" className="mb-6 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <h2 className="text-3xl font-bold">Our Menu</h2>
        <input
          placeholder="Search food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-72 rounded-lg bg-zinc-900 border border-zinc-700 px-4 py-2.5 outline-none focus:border-orange-500"
        />
      </section>
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full px-4 py-1.5 text-sm border ${
              category === c
                ? "bg-orange-500 text-black border-orange-500 font-semibold"
                : "border-zinc-700 hover:bg-zinc-800"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* STATES */}
      {loading && <p className="text-zinc-400">Loading menu...</p>}
      {error && <p className="text-red-400">Error: {error}</p>}
      {!loading && !error && filtered.length === 0 && (
        <p className="text-zinc-400">No items match your search.</p>
      )}

      {/* GRID */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60"
          >
            <img
              src={p.image_url || "https://placehold.co/600x400?text=Bite"}
              alt={p.name}
              onClick={() => setViewing(p)}
              className="h-48 w-full object-cover cursor-pointer"
            />
            <div className="p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <span className="font-bold text-orange-400">Rs. {Number(p.price)}</span>
              </div>
              <p className="mt-1 text-sm text-zinc-400">{p.description}</p>
              <p className={`mt-3 text-xs ${p.stock > 0 ? "text-green-400" : "text-red-400"}`}>
                {p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => setViewing(p)}
                  className="flex-1 rounded-lg border border-orange-500/50 px-3 py-2 text-sm text-orange-300 hover:bg-orange-500/10"
                >
                  🧊 Build in 3D
                </button>
                <button
                  disabled={p.stock <= 0}
                  onClick={() => addToCart(p)}
                  className="flex-1 rounded-lg bg-orange-500 px-3 py-2 text-sm font-semibold text-black hover:bg-orange-400 disabled:opacity-40"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 3D MODAL */}
      {viewing && (
        <FoodModal product={viewing} onClose={() => setViewing(null)} onAdd={() => addToCart(viewing)} />
      )}

      {/* TOAST */}
      {message && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[110] rounded-xl bg-zinc-800 border border-zinc-700 px-5 py-3 shadow-xl">
          {message}
        </div>
      )}
    </div>
  );
}