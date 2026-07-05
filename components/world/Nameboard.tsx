"use client";

import { Text } from "@react-three/drei";
import { TMaterial } from "./Themed";
import { nameboardPos } from "@/lib/layout";
import { profile } from "@/lib/content";

/** Angled identity signboard, like the reference's nameplate. */
export function Nameboard() {
  return (
    <group position={nameboardPos} rotation={[0, 0.7, 0]}>
      {/* posts */}
      {[-0.95, 0.95].map((x) => (
        <mesh key={x} position={[x, 0.8, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.09, 1.6, 8]} />
          <meshStandardMaterial color="#2b2f36" flatShading roughness={0.8} />
        </mesh>
      ))}
      {/* board */}
      <mesh position={[0, 2, 0]} rotation={[-0.12, 0, 0]} castShadow>
        <boxGeometry args={[2.9, 1.5, 0.14]} />
        <TMaterial colorKey="hub" roughness={0.85} />
      </mesh>
      {/* accent bar */}
      <mesh position={[0, 2.55, 0.09]} rotation={[-0.12, 0, 0]}>
        <boxGeometry args={[2.5, 0.09, 0.02]} />
        <TMaterial
          colorKey="accent"
          emissiveKey="accent"
          glowKey="lampGlow"
          glowScale={1.4}
        />
      </mesh>
      <Text
        position={[0, 2.12, 0.12]}
        rotation={[-0.12, 0, 0]}
        fontSize={0.34}
        letterSpacing={-0.02}
        color="#f5f2ea"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.6}
        textAlign="center"
        outlineWidth={0}
      >
        ABASS IBRAHIM
      </Text>
      <Text
        position={[0, 1.66, 0.12]}
        rotation={[-0.12, 0, 0]}
        fontSize={0.15}
        letterSpacing={0.05}
        color="#9aa0a6"
        anchorX="center"
        anchorY="middle"
      >
        FULL-STACK DEVELOPER · IT SPECIALIST
      </Text>
    </group>
  );
}
