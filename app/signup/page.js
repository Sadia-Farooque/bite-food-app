"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const input = "w-full rounded-lg bg-zinc-900 border border-zinc-700 px-4 py-2.5 outline-none focus:border-orange-500";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    if (form.password !== form.confirm) return setError("Passwords do not match.");

    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { full_name: form.name } },
    });
    setLoading(false);

    if (error) return setError(error.message);
    if (!data.session) return setError("Account created. Please check your email to confirm, then log in.");
    router.push("/");
  }

  return (
    <div className="max-w-md mx-auto mt-10 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8">
      <h1 className="text-3xl font-bold mb-1">Create account</h1>
      <p className="text-zinc-400 mb-6">Join Bite and start ordering.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" placeholder="Full name" required value={form.name} onChange={update} className={input} />
        <input name="email" type="email" placeholder="Email" required value={form.email} onChange={update} className={input} />
        <input name="password" type="password" placeholder="Password (min 6 chars)" required value={form.password} onChange={update} className={input} />
        <input name="confirm" type="password" placeholder="Confirm password" required value={form.confirm} onChange={update} className={input} />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button disabled={loading} className="w-full rounded-lg bg-orange-500 py-2.5 font-semibold text-black hover:bg-orange-400 disabled:opacity-50">
          {loading ? "Creating..." : "Sign up"}
        </button>
      </form>
      <p className="mt-4 text-sm text-zinc-400">
        Already have an account? <Link href="/login" className="text-orange-400">Log in</Link>
      </p>
    </div>
  );
}