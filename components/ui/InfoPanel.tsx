"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useWorld } from "@/store/useWorld";

const rows = [
  { k: "Drag", v: "Orbit the camera around the island" },
  { k: "Scroll", v: "Zoom in and out" },
  { k: "Click a building", v: "Open that section (Projects, Career…)" },
  { k: "Click the ground", v: "Walk your avatar there" },
  { k: "W A S D / Arrows", v: "Move your avatar" },
  { k: "☀️ / 🌙", v: "Switch between day and night" },
  { k: "✦ Guide", v: "Ask the AI guide anything about Abass" },
];

export function InfoPanel() {
  const infoOpen = useWorld((s) => s.infoOpen);
  const toggleInfo = useWorld((s) => s.toggleInfo);

  return (
    <AnimatePresence>
      {infoOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          onClick={() => toggleInfo(false)}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <motion.div
            initial={{ scale: 0.94, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="glass relative z-10 w-[min(92vw,460px)] rounded-2xl p-7"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[color:var(--accent)]">
              How to explore
            </div>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">Welcome to the world</h3>
            <p className="mt-2 text-[13px] leading-6 text-white/70">
              This is a fully interactive 3D portfolio — handcrafted in code with three.js. Every
              building is a section you can open.
            </p>
            <div className="mt-5 space-y-2.5">
              {rows.map((r) => (
                <div key={r.k} className="flex items-start gap-3">
                  <span className="min-w-[112px] rounded border border-white/12 bg-white/5 px-2 py-1 text-center font-mono text-[11px] text-white/85">
                    {r.k}
                  </span>
                  <span className="pt-1 text-[12.5px] leading-5 text-white/65">{r.v}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => toggleInfo(false)}
              className="mt-6 w-full rounded-lg py-3 font-mono text-[12px] uppercase tracking-widest text-[#0a0a0a]"
              style={{ background: "var(--accent)" }}
            >
              Got it
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
