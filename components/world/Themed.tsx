"use client";

import * as React from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useWorld } from "@/store/useWorld";
import { getPalette, type Palette } from "@/lib/palette";

type ColorKey = {
  [K in keyof Palette]: Palette[K] extends string ? K : never;
}[keyof Palette];

/**
 * A meshStandardMaterial whose base color lerps toward a palette color
 * whenever the day/night theme changes. Optionally emits light (windows, lamps,
 * screens) with an intensity that also follows the theme via `glowKey`.
 */
export function TMaterial({
  colorKey,
  emissiveKey,
  glowKey,
  glowScale = 1,
  ...props
}: {
  colorKey: ColorKey;
  emissiveKey?: ColorKey;
  glowKey?: "lampGlow";
  glowScale?: number;
} & Omit<React.ComponentProps<"meshStandardMaterial">, "color">) {
  const ref = React.useRef<THREE.MeshStandardMaterial>(null);
  const theme = useWorld((s) => s.theme);
  const target = React.useRef(new THREE.Color());
  const emTarget = React.useRef(new THREE.Color());

  useFrame((_, dt) => {
    const m = ref.current;
    if (!m) return;
    const p = getPalette(theme);
    const k = Math.min(1, dt * 2.4);
    target.current.set(p[colorKey]);
    m.color.lerp(target.current, k);
    if (emissiveKey) {
      emTarget.current.set(p[emissiveKey]);
      m.emissive.lerp(emTarget.current, k);
      const targetGlow = glowKey ? p[glowKey] * glowScale : 0;
      m.emissiveIntensity = THREE.MathUtils.lerp(m.emissiveIntensity, targetGlow, k);
    }
  });

  return (
    <meshStandardMaterial
      ref={ref}
      roughness={0.85}
      metalness={0}
      envMapIntensity={0.55}
      {...props}
    />
  );
}
