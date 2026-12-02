"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const AppContext = createContext(null);

export function useApp() {
  return useContext(AppContext);
}

export default function Providers({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);

  const refreshCart = useCallback(async () => {
    const { data } = await supabase.from("cart_items").select("quantity");
    setCartCount((data || []).reduce((sum, item) => sum + item.quantity, 0));
  }, []);

  const checkAdmin = useCallback(async (u) => {
    if (!u) return setIsAdmin(false);
    const { data } = await supabase.from("admins").select("email").maybeSingle();
    setIsAdmin(!!data);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      setSession(data.session);
      setUser(data.session?.user ?? null);
      await checkAdmin(data.session?.user);
      setLoading(false);
      refreshCart();
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);
      setTimeout(() => {
        refreshCart();
        checkAdmin(newSession?.user);
      }, 0);
    });

    return () => listener.subscription.unsubscribe();
  }, [refreshCart, checkAdmin]);

  async function logout() {
    await supabase.auth.signOut();
    setCartCount(0);
    setIsAdmin(false);
  }

  return (
    <AppContext.Provider value={{ user, session, loading, cartCount, isAdmin, refreshCart, logout }}>
      {children}
    </AppContext.Provider>
  );
}