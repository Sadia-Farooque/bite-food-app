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

  const refreshCart = useCallback(async () => {
    const { data } = await supabase.from("cart_items").select("quantity");
    setCartCount((data || []).reduce((sum, item) => sum + item.quantity, 0));
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setUser(data.session?.user ?? null);
      setLoading(false);
      refreshCart();
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);
      setTimeout(() => refreshCart(), 0);
    });

    return () => listener.subscription.unsubscribe();
  }, [refreshCart]);

  async function logout() {
    await supabase.auth.signOut();
    setCartCount(0);
  }

  return (
    <AppContext.Provider value={{ user, session, loading, cartCount, refreshCart, logout }}>
      {children}
    </AppContext.Provider>
  );
}