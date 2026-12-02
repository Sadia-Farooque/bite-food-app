"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";

const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false });

const words = ["burgers", "pizza", "wraps", "shakes", "fries"];
const ticker = ["🍔 Smash Burgers", "🍕 Fresh Pizza", "🌯 Zinger Wraps", "🍟 Loaded Fries", "🥤 Thick Shakes", "🔥 Hot Deals", "🛵 30-min Delivery"];
const spots = [
  "left-0 top-6 h-32 w-32 md:h-44 md:w-44 -rotate-6",
  "right-0 top-0 h-28 w-28 md:h-40 md:w-40 rotate-6",
  "right-8 bottom-2 h-32 w-32 md:h-44 md:w-44 -rotate-3",
];

export default function Hero({ products = [], onBuild }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % words.length), 1800);
    return () => clearInterval(id);
  }, []);

  const pics = products.filter((p) => p.image_url).slice(0, 3);

  return (
    <>
      <section className="relative mb-6 overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950">
        <motion.div
          animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-orange-500/30 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute -bottom-40 right-10 h-[28rem] w-[28rem] rounded-full bg-red-600/20 blur-3xl"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.07)_1px,transparent_0)] [background-size:24px_24px]" />

        <div className="relative z-10 grid items-center gap-8 p-8 md:grid-cols-2 md:p-14">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-1.5 text-sm text-orange-300"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              Kitchen open · delivering now
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-5 text-5xl font-black leading-[1.05] md:text-7xl"
            >
              Craving
              <br />
              <span className="relative inline-block h-[1.15em] overflow-hidden align-bottom">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={words[i]}
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.35 }}
                    className="inline-block bg-gradient-to-r from-orange-400 via-amber-300 to-red-500 bg-clip-text text-transparent"
                  >
                    {words[i]}?
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="mt-5 max-w-md text-lg text-zinc-400"
            >
              Hot, fresh and made to order. Watch your meal build itself in 3D, then get it at your door in 30 minutes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a href="#menu" className="rounded-xl bg-orange-500 px-6 py-3 font-bold text-black shadow-lg shadow-orange-500/30 hover:bg-orange-400">
                Order now →
              </a>
              <button onClick={onBuild} className="rounded-xl border border-zinc-700 bg-zinc-900/60 px-6 py-3 font-semibold hover:border-orange-500">
                🧊 Build a burger in 3D
              </button>
            </motion.div>

            <div className="mt-10 grid max-w-md grid-cols-3 gap-4">
              {[
                ["30 min", "Avg. delivery"],
                ["100%", "Fresh daily"],
                ["3D", "Live preview"],
              ].map(([big, small], k) => (
                <motion.div
                  key={small}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 + k * 0.1 }}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-3 text-center"
                >
                  <p className="text-2xl font-black text-orange-400">{big}</p>
                  <p className="text-xs text-zinc-400">{small}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative h-[340px] md:h-[460px]">
            {pics.map((p, idx) => (
              <motion.img
                key={p.id}
                src={p.image_url}
                alt={p.name}
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4 + idx, repeat: Infinity, ease: "easeInOut" }}
                className={`absolute rounded-2xl border border-zinc-700 object-cover shadow-2xl ${spots[idx]}`}
              />
            ))}
            <div className="absolute inset-0">
              <Hero3D />
            </div>
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute bottom-6 left-4 rounded-2xl bg-orange-500 px-4 py-3 font-black text-black shadow-xl"
            >
              🔥 Fresh deals daily
            </motion.div>
          </div>
        </div>
      </section>

      <div className="mb-10 overflow-hidden rounded-2xl bg-orange-500 py-3">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex w-max gap-10 whitespace-nowrap text-lg font-black text-black"
        >
          {[...ticker, ...ticker].map((t, k) => (
            <span key={k}>{t}</span>
          ))}
        </motion.div>
      </div>
    </>
  );
}