"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useApp } from "@/components/Providers";

export default function OrdersPage() {
  const { user, loading: authLoading } = useApp();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) return setLoading(false);
    supabase
      .from("orders")
      .select("id, total, status, address, phone, created_at, order_items(quantity, price, products(name))")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setOrders(data || []);
        setLoading(false);
      });
  }, [authLoading, user]);

  if (authLoading || loading) return <p className="text-zinc-400">Loading orders...</p>;
  if (!user)
    return (
      <p className="text-zinc-400">
        Please <Link href="/login" className="text-orange-400">log in</Link> to see your orders.
      </p>
    );

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>
      {orders.length === 0 && <p className="text-zinc-400">No orders yet.</p>}
      <div className="space-y-4">
        {orders.map((o) => (
          <div key={o.id} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="font-bold">Order #{o.id}</h3>
              <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs text-green-400 capitalize">{o.status}</span>
            </div>
            <ul className="text-sm text-zinc-300 space-y-1">
              {o.order_items.map((it, idx) => (
                <li key={idx}>
                  {it.quantity} × {it.products?.name} · Rs. {Number(it.price) * it.quantity}
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-zinc-400">
              <span>{new Date(o.created_at).toLocaleString()} · {o.address}</span>
              <b className="text-orange-400">Total: Rs. {Number(o.total)}</b>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}