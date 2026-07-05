"use client";

import * as React from "react";
import { useProgress } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import { useWorld } from "@/store/useWorld";
import { profile } from "@/lib/content";

export function LoadingScreen() {
  const { progress, active } = useProgress();
  const phase = useWorld((s) => s.phase);
  const setPhase = useWorld((s) => s.setPhase);
  const enter = useWorld((s) => s.enter);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    if (!active && progress >= 100) {
      const t = setTimeout(() => setReady(true), 400);
      return () => clearTimeout(t);
    }
  }, [active, progress]);

  // Fallback: some 3D text/materials aren't tracked by the loading manager, so
  // guarantee the "Enter" button appears shortly after mount regardless.
  React.useEffect(() => {
    const t = setTimeout(() => setReady(true), 2600);
    return () => clearTimeout(t);
  }, []);

  React.useEffect(() => {
    if (ready && phase === "loading") setPhase("intro");
  }, [ready, phase, setPhase]);

  const show = phase !== "explore";

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          style={{
            background:
              "radial-gradient(120% 120% at 50% 30%, rgba(20,26,40,0.86), rgba(6,8,12,0.96))",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center px-6 text-center"
          >
            <div className="font-mono text-[11px] uppercase tracking-[0.5em] text-[color:var(--accent)]">
              Welcome to
            </div>
            <h1 className="mt-4 font-display text-5xl font-bold tracking-tight text-white sm:text-7xl">
              {profile.name.split(" ")[0]}
              <span style={{ color: "var(--accent)" }}>&apos;s</span> World
            </h1>
            <p className="mt-4 max-w-md font-mono text-[13px] leading-6 text-[color:var(--ui-muted)]">
              An interactive 3D portfolio. {profile.role}. Explore the island —
              click the buildings, walk around, ask the guide anything.
            </p>

            {!ready ? (
              <div className="mt-10 w-64">
                <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: "var(--accent)" }}
                    animate={{ width: `${Math.round(progress)}%` }}
                    transition={{ ease: "easeOut" }}
                  />
                </div>
                <div className="mt-3 font-mono text-[11px] tracking-[0.3em] text-[color:var(--ui-muted)]">
                  BUILDING WORLD · {Math.round(progress)}%
                </div>
              </div>
            ) : (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                onClick={enter}
                className="group mt-10 inline-flex items-center gap-3 rounded-full px-8 py-4 font-mono text-[13px] font-medium uppercase tracking-[0.3em] transition-transform hover:scale-105"
                style={{ background: "var(--accent)", color: "#0a0a0a" }}
              >
                Enter World
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </motion.button>
            )}
          </motion.div>

          <div className="absolute bottom-8 font-mono text-[10px] uppercase tracking-[0.3em] text-white/30">
            Built with three.js · react-three-fiber · handcrafted in code
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
