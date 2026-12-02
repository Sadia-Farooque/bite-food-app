"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const input = "w-full rounded-lg bg-zinc-900 border border-zinc-700 px-4 py-2.5 outline-none focus:border-orange-500";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) return setError(error.message);
    router.push("/");
  }

  return (
    <div className="max-w-md mx-auto mt-10 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8">
      <h1 className="text-3xl font-bold mb-1">Welcome back</h1>
      <p className="text-zinc-400 mb-6">Log in to order your favourites.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
        <input type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button disabled={loading} className="w-full rounded-lg bg-orange-500 py-2.5 font-semibold text-black hover:bg-orange-400 disabled:opacity-50">
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>
      <p className="mt-4 text-sm text-zinc-400">
        No account? <Link href="/signup" className="text-orange-400">Sign up</Link>
      </p>
    </div>
  );
}