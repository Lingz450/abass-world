"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWorld } from "@/store/useWorld";
import { zones } from "@/lib/content";
import { InfoPanel } from "./InfoPanel";
import { Chatbot } from "./Chatbot";

function IconButton({
  label,
  active,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="glass flex h-10 w-10 items-center justify-center rounded-xl text-[16px] transition-transform hover:scale-105 sm:h-11 sm:w-11 sm:text-[18px]"
      style={{
        color: active ? "#0a0a0a" : "var(--ui-text)",
        background: active ? "var(--accent)" : "var(--ui-bg)",
      }}
    >
      {children}
    </button>
  );
}

export function Hud() {
  const phase = useWorld((s) => s.phase);
  const theme = useWorld((s) => s.theme);
  const muted = useWorld((s) => s.muted);
  const chatOpen = useWorld((s) => s.chatOpen);
  const infoOpen = useWorld((s) => s.infoOpen);
  const toggleTheme = useWorld((s) => s.toggleTheme);
  const toggleMute = useWorld((s) => s.toggleMute);
  const toggleChat = useWorld((s) => s.toggleChat);
  const toggleInfo = useWorld((s) => s.toggleInfo);
  const setActiveZone = useWorld((s) => s.setActiveZone);
  const activeZone = useWorld((s) => s.activeZone);

  const show = phase === "explore";

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Top-right controls */}
          <div className="fixed right-3 top-3 z-[70] flex gap-1.5 sm:right-4 sm:top-4 sm:gap-2">
            <IconButton label="Toggle day / night" onClick={toggleTheme}>
              {theme === "day" ? "☀️" : "🌙"}
            </IconButton>
            <IconButton label={muted ? "Unmute" : "Mute"} onClick={toggleMute}>
              {muted ? "🔇" : "🔊"}
            </IconButton>
            <IconButton label="How to explore" active={infoOpen} onClick={() => toggleInfo()}>
              ⓘ
            </IconButton>
            <IconButton label="Ask the guide" active={chatOpen} onClick={() => toggleChat()}>
              ✦
            </IconButton>
          </div>

          {/* Brand / name top-left (hidden when a panel is open) */}
          {!activeZone ? (
            <div className="fixed left-5 top-5 z-[55] select-none">
              <div className="font-display text-lg font-bold text-white drop-shadow">
                Abass<span style={{ color: "var(--accent)" }}>.</span>world
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/50">
                Interactive 3D Portfolio
              </div>
            </div>
          ) : null}

          {/* Bottom zone quick-nav */}
          <div className="fixed bottom-3 left-1/2 z-[55] flex w-full max-w-[560px] -translate-x-1/2 flex-wrap justify-center gap-1.5 px-3 sm:bottom-4">
            {zones.map((z) => (
              <button
                key={z.id}
                onClick={() => setActiveZone(z.id)}
                className="glass rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-transform hover:scale-105 sm:px-3.5 sm:py-2 sm:text-[11px]"
                style={{
                  color: activeZone === z.id ? "#0a0a0a" : "var(--ui-text)",
                  background: activeZone === z.id ? "var(--accent)" : "var(--ui-bg)",
                }}
              >
                {z.label}
              </button>
            ))}
          </div>

          {/* Controls hint bottom-right */}
          <div className="fixed bottom-4 right-4 z-[55] hidden font-mono text-[10px] uppercase leading-5 tracking-wider text-white/45 sm:block">
            <div>drag · orbit</div>
            <div>click ground · walk</div>
            <div>wasd · move</div>
          </div>

          <InfoPanel />
          <Chatbot />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
