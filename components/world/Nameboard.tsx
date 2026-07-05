"use client";

import { RoundedBox, Text, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { TMaterial } from "./Themed";
import { nameboardPos } from "@/lib/layout";

const TILT: [number, number, number] = [-0.12, 0, 0];

/** Angled identity signboard with portrait, like the reference's nameplate. */
export function Nameboard() {
  const portrait = useTexture("/images/abass.png", (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
  });

  return (
    <group position={nameboardPos} rotation={[0, 0.7, 0]}>
      {/* posts */}
      {[-1.35, 1.35].map((x) => (
        <mesh key={x} position={[x, 0.8, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.09, 1.6, 16]} />
          <meshStandardMaterial color="#2b2f36" roughness={0.8} envMapIntensity={0.5} />
        </mesh>
      ))}

      {/* board */}
      <RoundedBox args={[3.7, 1.7, 0.14]} radius={0.12} smoothness={4} position={[0, 2, 0]} rotation={TILT} castShadow>
        <TMaterial colorKey="hub" roughness={0.85} />
      </RoundedBox>

      {/* accent bar along the top */}
      <mesh position={[0, 2.68, 0.06]} rotation={TILT}>
        <boxGeometry args={[3.3, 0.09, 0.02]} />
        <TMaterial colorKey="accent" emissiveKey="accent" glowKey="lampGlow" glowScale={1.4} />
      </mesh>

      {/* portrait frame + photo (left side of the board) */}
      <mesh position={[-1.25, 2.02, 0.075]} rotation={TILT}>
        <boxGeometry args={[1.06, 1.26, 0.05]} />
        <TMaterial colorKey="accent" roughness={0.6} />
      </mesh>
      <mesh position={[-1.25, 2.03, 0.115]} rotation={TILT}>
        <planeGeometry args={[0.94, 1.12]} />
        <meshBasicMaterial map={portrait} toneMapped={false} />
      </mesh>

      {/* name + role (right of the portrait) */}
      <Text
        position={[0.55, 2.28, 0.12]}
        rotation={TILT}
        fontSize={0.31}
        letterSpacing={-0.01}
        color="#f5f2ea"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.3}
        textAlign="center"
      >
        ABASS{"\n"}IBRAHIM
      </Text>
      <Text
        position={[0.55, 1.7, 0.12]}
        rotation={TILT}
        fontSize={0.115}
        letterSpacing={0.06}
        color="#9aa0a6"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.4}
        textAlign="center"
      >
        FULL-STACK DEVELOPER{"\n"}IT SPECIALIST · LAGOS
      </Text>
    </group>
  );
}
