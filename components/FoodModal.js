"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { getRecipe } from "./recipes";

const FoodBuilder3D = dynamic(() => import("./FoodBuilder3D"), { ssr: false });

export default function FoodModal({ product, onClose, onAdd }) {
  const layers = getRecipe(product.category);
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);

  // Drop one ingredient every 0.65s
  useEffect(() => {
    setStep(0);
    const id = setInterval(() => {
      setStep((s) => {
        if (s >= layers.length) {
          clearInterval(id);
          return s;
        }
        return s + 1;
      });
    }, 650);
    return () => clearInterval(id);
  }, [run, product.id, layers.length]);

  const done = step >= layers.length;

  return (
    <div onClick={onClose} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative grid w-full max-w-4xl overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 md:grid-cols-2"
      >
        <button onClick={onClose} className="absolute right-4 top-4 z-10 h-9 w-9 rounded-full bg-zinc-800 hover:bg-zinc-700">✕</button>

        <div className="h-80 md:h-[460px] bg-gradient-to-b from-orange-500/10 to-zinc-950">
          <FoodBuilder3D layers={layers} step={step} />
        </div>

        <div className="p-6 md:p-8 flex flex-col">
          <p className="text-sm text-orange-400 font-semibold">{product.category || "Special"}</p>
          <h2 className="text-3xl font-black">{product.name}</h2>
          <p className="mt-1 text-zinc-400">{product.description}</p>

          <h3 className="mt-6 mb-3 text-sm uppercase tracking-wider text-zinc-500">
            {done ? "Ready to serve! 🎉" : "Building your order..."}
          </h3>
          <ul className="space-y-2 flex-1">
            {layers.map((l, i) => (
              <motion.li
                key={l.name}
                animate={{ opacity: i < step ? 1 : 0.35, x: i < step ? 0 : 8 }}
                className="flex items-center gap-3"
              >
                <span className="h-4 w-4 rounded-full border border-zinc-600" style={{ background: i < step ? l.color : "transparent" }} />
                <span>{l.name}</span>
                {i < step && <span className="ml-auto text-green-400 text-sm">✓</span>}
              </motion.li>
            ))}
          </ul>

          <p className="mt-4 text-xs text-zinc-500">Tip: drag the model to rotate it</p>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-bold text-orange-400">Rs. {Number(product.price)}</span>
            <button onClick={() => setRun((r) => r + 1)} className="ml-auto rounded-lg border border-zinc-700 px-4 py-2 hover:bg-zinc-800">
              ↻ Rebuild
            </button>
            <button
              disabled={product.stock <= 0}
              onClick={() => { onAdd(); onClose(); }}
              className="rounded-lg bg-orange-500 px-4 py-2 font-semibold text-black hover:bg-orange-400 disabled:opacity-40"
            >
              Add to cart
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}