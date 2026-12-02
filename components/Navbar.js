"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "./Providers";

export default function Navbar() {
  const { user, cartCount, isAdmin, logout } = useApp();
  const router = useRouter();

  async function handleLogout() {
    await logout();
    router.push("/login");
  }

  const name = user?.user_metadata?.full_name || user?.email;

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-zinc-950/80 border-b border-zinc-800">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="text-2xl font-black text-orange-500">
          Bite<span className="text-zinc-100">.</span>
        </Link>
        <div className="flex flex-wrap items-center justify-end gap-3 text-sm">
          <Link href="/" className="hover:text-orange-400">Menu</Link>
          {user ? (
            <>
              <Link href="/orders" className="hover:text-orange-400">My Orders</Link>
              {isAdmin && (
                <Link href="/admin" className="hover:text-orange-400">Admin</Link>
              )}
              <Link href="/cart" className="hover:text-orange-400">
                Cart
                <span className="ml-1 rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-black">
                  {cartCount}
                </span>
              </Link>
              <span className="hidden md:inline text-zinc-400">Hi, {name}</span>
              <button
                onClick={handleLogout}
                className="rounded-lg border border-zinc-700 px-3 py-1.5 hover:bg-zinc-800"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-orange-400">Login</Link>
              <Link href="/signup" className="rounded-lg bg-orange-500 px-3 py-1.5 font-semibold text-black hover:bg-orange-400">
                Sign up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}