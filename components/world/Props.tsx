"use client";

import * as React from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { TMaterial } from "./Themed";

export function Tree({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.2, 1, 8]} />
        <meshStandardMaterial color="#6b4a2b" roughness={1} envMapIntensity={0.4} />
      </mesh>
      <mesh position={[0, 1.3, 0]} castShadow>
        <coneGeometry args={[0.9, 1.5, 9]} />
        <TMaterial colorKey="foliage" roughness={1} />
      </mesh>
      <mesh position={[0, 2.15, 0]} castShadow>
        <coneGeometry args={[0.66, 1.15, 9]} />
        <TMaterial colorKey="foliage" roughness={1} />
      </mesh>
    </group>
  );
}

export function Lamp({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.1, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.08, 2.2, 6]} />
        <meshStandardMaterial color="#2b2f36" roughness={0.8} />
      </mesh>
      <mesh position={[0, 2.25, 0]}>
        <icosahedronGeometry args={[0.22, 0]} />
        <TMaterial
          colorKey="windowGlow"
          emissiveKey="windowGlow"
          glowKey="lampGlow"
          glowScale={2.2}
          roughness={0.4}
        />
      </mesh>
    </group>
  );
}

export function Bench({
  position,
  rotation = 0,
}: {
  position: [number, number, number];
  rotation?: number;
}) {
  return (
    <group position={[position[0], position[1] + 0.45, position[2]]} rotation={[0, rotation, 0]}>
      <RoundedBox args={[1.3, 0.1, 0.4]} radius={0.045} smoothness={3} position={[0, 0.32, 0]} castShadow>
        <meshStandardMaterial color="#8a6a3a" roughness={0.9} envMapIntensity={0.5} />
      </RoundedBox>
      <RoundedBox args={[1.3, 0.1, 0.35]} radius={0.045} smoothness={3} position={[0, 0.55, -0.15]} rotation={[-0.3, 0, 0]} castShadow>
        <meshStandardMaterial color="#8a6a3a" roughness={0.9} envMapIntensity={0.5} />
      </RoundedBox>
      {[-0.5, 0.5].map((x) => (
        <RoundedBox key={x} args={[0.12, 0.3, 0.36]} radius={0.04} smoothness={3} position={[x, 0.15, 0]} castShadow>
          <meshStandardMaterial color="#4a4a4a" roughness={0.9} envMapIntensity={0.5} />
        </RoundedBox>
      ))}
    </group>
  );
}

export function Rock({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <mesh position={[position[0], 0.22 * scale, position[2]]} scale={scale} castShadow>
      <icosahedronGeometry args={[0.34, 0]} />
      <TMaterial colorKey="rock" roughness={1} />
    </mesh>
  );
}

export function Bush({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.3, 0]} castShadow>
        <icosahedronGeometry args={[0.42, 1]} />
        <TMaterial colorKey="foliage" roughness={1} />
      </mesh>
      <mesh position={[0.32, 0.22, 0.1]} castShadow>
        <icosahedronGeometry args={[0.3, 1]} />
        <TMaterial colorKey="foliage" roughness={1} />
      </mesh>
    </group>
  );
}

export function Flower({
  position,
  colorKey = "accent",
}: {
  position: [number, number, number];
  colorKey?: "accent" | "accent2" | "building3";
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.36, 5]} />
        <TMaterial colorKey="grassEdge" roughness={1} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <icosahedronGeometry args={[0.09, 0]} />
        <TMaterial colorKey={colorKey} emissiveKey={colorKey} glowKey="lampGlow" glowScale={0.5} roughness={0.7} />
      </mesh>
    </group>
  );
}

/** Puffy low-poly cloud that drifts slowly and wraps around the island. */
export function Cloud({
  position,
  scale = 1,
  speed = 0.35,
}: {
  position: [number, number, number];
  scale?: number;
  speed?: number;
}) {
  const ref = React.useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    g.position.x += dt * speed;
    if (g.position.x > 24) g.position.x = -24;
  });
  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh>
        <icosahedronGeometry args={[1.05, 0]} />
        <TMaterial colorKey="cloud" roughness={1} />
      </mesh>
      <mesh position={[1.1, -0.15, 0.15]}>
        <icosahedronGeometry args={[0.72, 0]} />
        <TMaterial colorKey="cloud" roughness={1} />
      </mesh>
      <mesh position={[-1.05, -0.2, -0.1]}>
        <icosahedronGeometry args={[0.62, 0]} />
        <TMaterial colorKey="cloud" roughness={1} />
      </mesh>
    </group>
  );
}

/** Small floating rock islet with a tree — depth + whimsy around the main island. */
export function FloatingIslet({
  position,
  scale = 1,
  bobSpeed = 0.6,
}: {
  position: [number, number, number];
  scale?: number;
  bobSpeed?: number;
}) {
  const ref = React.useRef<THREE.Group>(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    g.position.y = position[1] + Math.sin(performance.now() / 1000 * bobSpeed + position[0]) * 0.35;
  });
  return (
    <group ref={ref} position={position} scale={scale}>
      {/* inverted cone — rock tapering downward */}
      <mesh rotation={[Math.PI, 0, 0]} castShadow>
        <coneGeometry args={[1.15, 1.7, 8]} />
        <TMaterial colorKey="soil" roughness={1} />
      </mesh>
      <mesh position={[0, 0.86, 0]}>
        <cylinderGeometry args={[1.02, 1.15, 0.4, 8]} />
        <TMaterial colorKey="grass" roughness={1} />
      </mesh>
      <Tree position={[0, 1, 0]} scale={0.55} />
    </group>
  );
}

const trees: [number, number, number][] = [
  [-9.5, 0, -2],
  [-9, 0, 4.5],
  [-2.5, 0, 8.4],
  [3, 0, -8.6],
  [10, 0, -1],
  [9.6, 0, 6],
  [0.5, 0, -8.8],
  [-9.6, 0, -7],
  [4.5, 0, 8.4],
  [-4.5, 0, -8],
];

const lamps: [number, number, number][] = [
  [-3.4, 0, 3.4],
  [3.4, 0, 3.4],
  [-3.4, 0, -3.4],
  [3.4, 0, -3.4],
  [9, 0, 6.5],
  [-9, 0, 3.5],
];

const benches: { p: [number, number, number]; r: number }[] = [
  { p: [-2.6, 0, 5.2], r: 0.3 },
  { p: [2.6, 0, 5.2], r: -0.3 },
  { p: [5.5, 0, 5.5], r: -0.9 },
];

const rocks: { p: [number, number, number]; s: number }[] = [
  { p: [-6.5, 0, 1.5], s: 1 },
  { p: [-6.1, 0, 2.1], s: 0.6 },
  { p: [8.2, 0, -2.5], s: 0.8 },
  { p: [2.2, 0, 7.8], s: 0.7 },
  { p: [-2.2, 0, -6.6], s: 0.9 },
  { p: [6.8, 0, 1.2], s: 0.55 },
];

const bushes: { p: [number, number, number]; s: number }[] = [
  { p: [-8, 0, -1.5], s: 1 },
  { p: [5.2, 0, -4.2], s: 0.9 },
  { p: [-4.8, 0, 6.8], s: 1.1 },
  { p: [9.2, 0, 4.6], s: 0.8 },
  { p: [1.6, 0, -6.8], s: 1 },
];

const flowers: { p: [number, number, number]; c: "accent" | "accent2" | "building3" }[] = [
  { p: [-2.2, 0, 2.6], c: "accent" },
  { p: [-1.7, 0, 2.9], c: "building3" },
  { p: [2.4, 0, 2.5], c: "accent2" },
  { p: [2.8, 0, 2.1], c: "accent" },
  { p: [-5.6, 0, 4.4], c: "building3" },
  { p: [7.4, 0, 6.2], c: "accent2" },
  { p: [-7.2, 0, 5.6], c: "accent" },
];

const clouds: { p: [number, number, number]; s: number; v: number }[] = [
  { p: [-10, 9.5, -6], s: 1.3, v: 0.3 },
  { p: [6, 11, -9], s: 1, v: 0.42 },
  { p: [-2, 10, 8], s: 0.8, v: 0.5 },
  { p: [12, 8.6, 3], s: 1.1, v: 0.26 },
];

const islets: { p: [number, number, number]; s: number }[] = [
  { p: [-16.5, -2.5, -3], s: 1 },
  { p: [16, -3.5, 6], s: 0.8 },
  { p: [13, -5, -10], s: 0.65 },
];

export function Props() {
  return (
    <group>
      {trees.map((p, i) => (
        <Tree key={`t${i}`} position={p} scale={0.9 + (i % 3) * 0.15} />
      ))}
      {lamps.map((p, i) => (
        <Lamp key={`l${i}`} position={p} />
      ))}
      {benches.map((b, i) => (
        <Bench key={`b${i}`} position={b.p} rotation={b.r} />
      ))}
      {rocks.map((r, i) => (
        <Rock key={`r${i}`} position={r.p} scale={r.s} />
      ))}
      {bushes.map((b, i) => (
        <Bush key={`bu${i}`} position={b.p} scale={b.s} />
      ))}
      {flowers.map((f, i) => (
        <Flower key={`f${i}`} position={f.p} colorKey={f.c} />
      ))}
      {clouds.map((c, i) => (
        <Cloud key={`c${i}`} position={c.p} scale={c.s} speed={c.v} />
      ))}
      {islets.map((il, i) => (
        <FloatingIslet key={`i${i}`} position={il.p} scale={il.s} bobSpeed={0.5 + i * 0.2} />
      ))}
    </group>
  );
}
