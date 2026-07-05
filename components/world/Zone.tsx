"use client";

import * as React from "react";
import { Html, useCursor } from "@react-three/drei";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { useWorld } from "@/store/useWorld";
import type { ZoneId } from "@/lib/content";

/**
 * Wraps a building so it becomes a clickable navigation zone:
 * hover lifts + highlights it and shows a label; click focuses the camera
 * and opens the zone's content panel.
 */
export function Zone({
  id,
  label,
  position,
  labelHeight = 3.2,
  children,
}: {
  id: ZoneId;
  label: string;
  position: [number, number, number];
  labelHeight?: number;
  children: React.ReactNode;
}) {
  const group = React.useRef<THREE.Group>(null);
  const [hovered, setHovered] = React.useState(false);
  const setHoveredZone = useWorld((s) => s.setHoveredZone);
  const setActiveZone = useWorld((s) => s.setActiveZone);
  const activeZone = useWorld((s) => s.activeZone);
  const phase = useWorld((s) => s.phase);

  useCursor(hovered && phase === "explore");

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (phase !== "explore") return;
    setHovered(true);
    setHoveredZone(id);
  };
  const out = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(false);
    setHoveredZone(null);
  };
  const click = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (phase !== "explore") return;
    setActiveZone(id);
  };

  const t = React.useRef(0);
  useFrame((_, dt) => {
    if (!group.current) return;
    t.current += dt;
    const active = activeZone === id;
    const targetScale = hovered || active ? 1.06 : 1;
    const s = THREE.MathUtils.lerp(group.current.scale.x, targetScale, Math.min(1, dt * 8));
    group.current.scale.setScalar(s);
    // gentle idle bob
    group.current.position.y = position[1] + Math.sin(t.current * 1.3 + position[0]) * 0.04;
  });

  const showLabel = phase === "explore";
  const labelNode = (
    <Html
      position={[0, labelHeight, 0]}
      center
      occlude={false}
      zIndexRange={[40, 0]}
      style={{ pointerEvents: "none", transition: "opacity 0.2s" }}
    >
      <div
        className="select-none whitespace-nowrap rounded-full px-3 py-1 font-mono text-[13px] font-medium tracking-widest"
        style={{
          background: hovered ? "rgba(200,240,74,0.92)" : "rgba(10,12,16,0.7)",
          color: hovered ? "#0a0a0a" : "#f0ede6",
          border: "1px solid rgba(255,255,255,0.14)",
          backdropFilter: "blur(6px)",
          transform: hovered ? "scale(1.08)" : "scale(1)",
          transition: "all 0.18s ease",
        }}
      >
        {label.toUpperCase()}
      </div>
    </Html>
  );

  return (
    <group
      ref={group}
      position={position}
      onPointerOver={over}
      onPointerOut={out}
      onClick={click}
    >
      {children}
      {showLabel ? labelNode : null}
    </group>
  );
}
