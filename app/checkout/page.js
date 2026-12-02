"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useApp } from "@/components/Providers";

const input = "w-full rounded-lg bg-zinc-900 border border-zinc-700 px-4 py-2.5 outline-none focus:border-orange-500";

export default function CheckoutPage() {
  const router = useRouter();
  const { user, session, refreshCart } = useApp();
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!user)
    return (
      <p className="text-zinc-400">
        Please <Link href="/login" className="text-orange-400">log in</Link> to checkout.
      </p>
    );

  async function placeOrder(e) {
    e.preventDefault();
    setError("");
    if (!/^03\d{9}$/.test(phone)) return setError("Enter a valid phone number, e.g. 03001234567");

    setLoading(true);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({ address, phone }),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) return setError(data.error);
      await refreshCart();
    window.location.href = "/orders";
  }

  return (
    <div className="max-w-md mx-auto rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8">
      <h1 className="text-3xl font-bold mb-1">Checkout</h1>
      <p className="text-zinc-400 mb-6">Cash on delivery 🛵</p>
      <form onSubmit={placeOrder} className="space-y-4">
        <textarea placeholder="Delivery address" required value={address} onChange={(e) => setAddress(e.target.value)} className={input} rows={3} />
        <input placeholder="Phone (03001234567)" required value={phone} onChange={(e) => setPhone(e.target.value)} className={input} />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button disabled={loading} className="w-full rounded-lg bg-orange-500 py-3 font-bold text-black hover:bg-orange-400 disabled:opacity-50">
          {loading ? "Placing order..." : "Place order"}
        </button>
      </form>
    </div>
  );
}