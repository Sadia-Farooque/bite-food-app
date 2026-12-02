"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useApp } from "@/components/Providers";

const input = "w-full rounded-lg bg-zinc-900 border border-zinc-700 px-3 py-2 outline-none focus:border-orange-500";
const empty = { name: "", description: "", category: "", price: "", stock: "", image_url: "" };

export default function AdminPage() {
  const { user, loading: authLoading, isAdmin } = useApp();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  async function loadProducts() {
    const { data } = await supabase.from("products").select("*").order("id");
    setProducts(data || []);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function flash(text) {
    setMessage(text);
    setTimeout(() => setMessage(""), 2500);
  }

  // CREATE + UPDATE
  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.price) return flash("Name and price are required");
    const payload = {
      name: form.name,
      description: form.description,
      category: form.category,
      image_url: form.image_url,
      price: Number(form.price),
      stock: Number(form.stock || 0),
    };
    const { error } = editingId
      ? await supabase.from("products").update(payload).eq("id", editingId)
      : await supabase.from("products").insert(payload);
    if (error) return flash(error.message);
    flash(editingId ? "Product updated ✅" : "Product added ✅");
    setForm(empty);
    setEditingId(null);
    loadProducts();
  }

  function startEdit(p) {
    setEditingId(p.id);
    setForm({
      name: p.name,
      description: p.description || "",
      category: p.category || "",
      price: p.price,
      stock: p.stock,
      image_url: p.image_url || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // DELETE
  async function handleDelete(p) {
    if (!confirm(`Delete ${p.name}?`)) return;
    const { error } = await supabase.from("products").delete().eq("id", p.id);
    if (error) return flash(error.message);
    flash("Product deleted 🗑️");
    loadProducts();
  }

  // UPDATE inventory
  async function changeStock(p, amount) {
    const newStock = Math.max(0, p.stock + amount);
    const { error } = await supabase.from("products").update({ stock: newStock }).eq("id", p.id);
    if (error) return flash(error.message);
    loadProducts();
  }

  if (authLoading) return <p className="text-zinc-400">Loading...</p>;
  if (!user)
    return (
      <p className="text-zinc-400">
        Please <Link href="/login" className="text-orange-400">log in</Link> to access admin.
      </p>
    );
  if (!isAdmin)
    return (
      <div className="max-w-md mx-auto mt-16 text-center rounded-2xl border border-red-500/30 bg-red-500/10 p-8">
        <p className="text-4xl mb-3">⛔</p>
        <h1 className="text-2xl font-bold mb-2">Access denied</h1>
        <p className="text-zinc-400">This page is for admins only.</p>
        <Link href="/" className="inline-block mt-5 text-orange-400">← Back to menu</Link>
      </div>
    );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Admin · Manage Menu</h1>

      <form onSubmit={handleSubmit} className="grid gap-3 md:grid-cols-3 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 mb-8">
        <input name="name" placeholder="Name *" value={form.name} onChange={update} className={input} />
        <input name="category" placeholder="Category (e.g. Burgers)" value={form.category} onChange={update} className={input} />
        <input name="price" type="number" placeholder="Price (Rs.) *" value={form.price} onChange={update} className={input} />
        <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={update} className={input} />
        <input name="image_url" placeholder="Image URL" value={form.image_url} onChange={update} className={`${input} md:col-span-2`} />
        <input name="description" placeholder="Description" value={form.description} onChange={update} className={`${input} md:col-span-3`} />
        <div className="md:col-span-3 flex gap-3">
          <button className="rounded-lg bg-orange-500 px-5 py-2 font-semibold text-black hover:bg-orange-400">
            {editingId ? "Update product" : "Add product"}
          </button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setForm(empty); }} className="rounded-lg border border-zinc-700 px-5 py-2 hover:bg-zinc-800">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="overflow-x-auto rounded-2xl border border-zinc-800">
        <table className="w-full text-sm">
          <thead className="bg-zinc-900 text-left text-zinc-400">
            <tr>
              <th className="p-3">Item</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-zinc-800">
                <td className="p-3 flex items-center gap-3">
                  <img src={p.image_url || "https://placehold.co/80"} alt={p.name} className="h-10 w-10 rounded-lg object-cover" />
                  {p.name}
                </td>
                <td className="p-3">{p.category}</td>
                <td className="p-3">Rs. {Number(p.price)}</td>
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => changeStock(p, -1)} className="h-7 w-7 rounded border border-zinc-700 hover:bg-zinc-800">−</button>
                    <span className={p.stock === 0 ? "text-red-400" : ""}>{p.stock}</span>
                    <button onClick={() => changeStock(p, 1)} className="h-7 w-7 rounded border border-zinc-700 hover:bg-zinc-800">+</button>
                  </div>
                </td>
                <td className="p-3 space-x-3">
                  <button onClick={() => startEdit(p)} className="text-orange-400 hover:underline">Edit</button>
                  <button onClick={() => handleDelete(p)} className="text-red-400 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {message && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-xl bg-zinc-800 border border-zinc-700 px-5 py-3 shadow-xl">
          {message}
        </div>
      )}
    </div>
  );
}