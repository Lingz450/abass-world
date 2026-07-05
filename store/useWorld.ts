"use client";

import { create } from "zustand";
import type { ZoneId } from "@/lib/content";

export type Phase = "loading" | "intro" | "explore";
export type Theme = "day" | "night";

interface WorldState {
  phase: Phase;
  theme: Theme;
  muted: boolean;
  activeZone: ZoneId | null;
  hoveredZone: ZoneId | null;
  chatOpen: boolean;
  infoOpen: boolean;
  // Where the player clicked on the ground for the avatar to walk to.
  moveTarget: [number, number, number] | null;

  enter: () => void;
  setPhase: (p: Phase) => void;
  toggleTheme: () => void;
  toggleMute: () => void;
  setActiveZone: (z: ZoneId | null) => void;
  setHoveredZone: (z: ZoneId | null) => void;
  toggleChat: (v?: boolean) => void;
  toggleInfo: (v?: boolean) => void;
  setMoveTarget: (p: [number, number, number] | null) => void;
}

export const useWorld = create<WorldState>()((set) => ({
  phase: "loading",
  theme: "night",
  muted: true,
  activeZone: null,
  hoveredZone: null,
  chatOpen: false,
  infoOpen: false,
  moveTarget: null,

  enter: () => set({ phase: "explore", muted: false }),
  setPhase: (p) => set({ phase: p }),
  toggleTheme: () =>
    set((s) => ({ theme: s.theme === "day" ? "night" : "day" })),
  toggleMute: () => set((s) => ({ muted: !s.muted })),
  setActiveZone: (z) => set({ activeZone: z, infoOpen: false }),
  setHoveredZone: (z) => set({ hoveredZone: z }),
  toggleChat: (v) => set((s) => ({ chatOpen: v ?? !s.chatOpen })),
  toggleInfo: (v) => set((s) => ({ infoOpen: v ?? !s.infoOpen })),
  setMoveTarget: (p) => set({ moveTarget: p }),
}));

// Dev/debug handle — lets tooling inspect world state in the browser console.
if (typeof window !== "undefined") {
  (window as unknown as { __world: typeof useWorld }).__world = useWorld;
}
