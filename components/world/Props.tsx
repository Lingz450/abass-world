"use client";

import * as React from "react";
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
        <cylinderGeometry args={[0.14, 0.18, 1, 6]} />
        <meshStandardMaterial color="#6b4a2b" flatShading roughness={1} />
      </mesh>
      <mesh position={[0, 1.35, 0]} castShadow>
        <coneGeometry args={[0.75, 1.3, 7]} />
        <TMaterial colorKey="grass" roughness={1} />
      </mesh>
      <mesh position={[0, 2.15, 0]} castShadow>
        <coneGeometry args={[0.55, 1, 7]} />
        <TMaterial colorKey="grass" roughness={1} />
      </mesh>
    </group>
  );
}

export function Lamp({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.1, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.08, 2.2, 6]} />
        <meshStandardMaterial color="#2b2f36" flatShading roughness={0.8} />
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
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 0.32, 0]} castShadow>
        <boxGeometry args={[1.3, 0.1, 0.4]} />
        <meshStandardMaterial color="#8a6a3a" flatShading roughness={1} />
      </mesh>
      <mesh position={[0, 0.55, -0.15]} rotation={[-0.3, 0, 0]} castShadow>
        <boxGeometry args={[1.3, 0.1, 0.35]} />
        <meshStandardMaterial color="#8a6a3a" flatShading roughness={1} />
      </mesh>
      {[-0.5, 0.5].map((x) => (
        <mesh key={x} position={[x, 0.15, 0]} castShadow>
          <boxGeometry args={[0.12, 0.3, 0.36]} />
          <meshStandardMaterial color="#4a4a4a" flatShading roughness={1} />
        </mesh>
      ))}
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
    </group>
  );
}
