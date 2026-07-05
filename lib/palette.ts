import type { Theme } from "@/store/useWorld";

export interface Palette {
  sky: string;
  fog: string;
  grass: string;
  grassEdge: string;
  soil: string;
  foliage: string;
  path: string;
  ambient: number;
  sun: number;
  sunColor: string;
  hemiSky: string;
  hemiGround: string;
  building1: string; // projects (warm)
  building2: string; // career (blue)
  building3: string; // writing (salmon)
  hub: string;
  windowGlow: string;
  lampGlow: number;
  accent: string;
  accent2: string;
  cloud: string;
  rock: string;
}

const day: Palette = {
  sky: "#add4ec",
  fog: "#bfe0f2",
  grass: "#83c06a",
  grassEdge: "#63a352",
  soil: "#b98b57",
  foliage: "#5aa85a",
  path: "#e7cf94",
  ambient: 0.85,
  sun: 1.8,
  sunColor: "#fff3d6",
  hemiSky: "#cfeeff",
  hemiGround: "#6ba05c",
  building1: "#f0b23c",
  building2: "#5f9bd6",
  building3: "#f08a5d",
  hub: "#3a4a5a",
  windowGlow: "#bfe6ff",
  lampGlow: 0.15,
  accent: "#8bd44a",
  accent2: "#3fb9a0",
  cloud: "#ffffff",
  rock: "#b8b2a6",
};

const night: Palette = {
  sky: "#0b1224",
  fog: "#0e1830",
  grass: "#31573f",
  grassEdge: "#22402e",
  soil: "#3c2e22",
  foliage: "#2b4d34",
  path: "#5a5540",
  ambient: 0.5,
  sun: 0.6,
  sunColor: "#aec4ff",
  hemiSky: "#33487a",
  hemiGround: "#1a2a1e",
  building1: "#b98a38",
  building2: "#3d5f8f",
  building3: "#9a5a45",
  hub: "#26333f",
  windowGlow: "#c8f04a",
  lampGlow: 1.0,
  accent: "#c8f04a",
  accent2: "#4af0c8",
  cloud: "#2c3c5e",
  rock: "#3d4450",
};

export function getPalette(theme: Theme): Palette {
  return theme === "day" ? day : night;
}
