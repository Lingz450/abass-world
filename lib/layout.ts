import type { ZoneId } from "@/lib/content";

// World-space anchor (building base center) for each zone, on the island top (y=0).
export const anchors: Record<ZoneId, [number, number, number]> = {
  about: [0, 0, 0],
  projects: [-7.5, 0, -5.5],
  career: [7, 0, -6],
  writing: [9, 0, 3],
  contact: [6.5, 0, 8],
};

export const nameboardPos: [number, number, number] = [-8.5, 0, 7];

// Island footprint (rounded slab). Kept compact so the diorama reads as full.
export const ISLAND = { w: 23, d: 20, h: 1.6, radius: 2.2, topY: 0 };

// Default free-explore camera — orthographic isometric vantage (toy-diorama look).
export const DEFAULT_CAM: [number, number, number] = [24, 20, 24];
export const DEFAULT_TARGET: [number, number, number] = [0, 1, 0];
// Orthographic frustum height (world units visible vertically at zoom 1).
export const VIEW_SIZE = 27;
export const DEFAULT_ZOOM = 1;
export const FOCUS_ZOOM = 2.1;
