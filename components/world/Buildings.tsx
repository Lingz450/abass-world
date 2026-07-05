"use client";

import * as React from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Zone } from "./Zone";
import { TMaterial } from "./Themed";
import { anchors } from "@/lib/layout";

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function WindowGrid({
  cols,
  rows,
  spacingX,
  spacingY,
  z,
  y0,
  size = 0.42,
}: {
  cols: number;
  rows: number;
  spacingX: number;
  spacingY: number;
  z: number;
  y0: number;
  size?: number;
}) {
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = (c - (cols - 1) / 2) * spacingX;
      const y = y0 + r * spacingY;
      cells.push(
        <mesh key={`${r}-${c}`} position={[x, y, z]}>
          <planeGeometry args={[size, size]} />
          <TMaterial
            colorKey="building2"
            emissiveKey="windowGlow"
            glowKey="lampGlow"
            glowScale={1.6}
            roughness={0.5}
          />
        </mesh>,
      );
    }
  }
  return <>{cells}</>;
}

/* ------------------------------------------------------------------ */
/* Central hub — About                                                */
/* ------------------------------------------------------------------ */

function HubCore() {
  const ref = React.useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 0.6;
      ref.current.rotation.x += dt * 0.2;
      ref.current.position.y = 4 + Math.sin(performance.now() / 700) * 0.15;
    }
  });
  return (
    <mesh ref={ref} position={[0, 4, 0]} castShadow>
      <icosahedronGeometry args={[0.8, 0]} />
      <TMaterial
        colorKey="accent"
        emissiveKey="accent"
        glowKey="lampGlow"
        glowScale={2}
        roughness={0.3}
        metalness={0.1}
      />
    </mesh>
  );
}

export function CentralHub() {
  const screens = Array.from({ length: 5 });
  return (
    <Zone id="about" label="About" position={anchors.about} labelHeight={4.6}>
      {/* base drum */}
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.7, 2.9, 0.6, 40]} />
        <TMaterial colorKey="hub" roughness={0.9} />
      </mesh>
      {/* body drum */}
      <mesh position={[0, 1.35, 0]} castShadow>
        <cylinderGeometry args={[2.15, 2.35, 1.5, 40]} />
        <TMaterial colorKey="hub" roughness={0.9} />
      </mesh>
      {/* screen panels wrapping the body */}
      {screens.map((_, i) => {
        const a = (i / screens.length) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 2.24, 1.5, Math.sin(a) * 2.24]}
            rotation={[0, -a + Math.PI / 2, 0]}
          >
            <planeGeometry args={[1.5, 0.8]} />
            <TMaterial
              colorKey="accent2"
              emissiveKey="accent2"
              glowKey="lampGlow"
              glowScale={1.4}
              roughness={0.5}
            />
          </mesh>
        );
      })}
      {/* ledge */}
      <mesh position={[0, 2.2, 0]} castShadow>
        <cylinderGeometry args={[2.4, 2.4, 0.2, 40]} />
        <TMaterial colorKey="hub" roughness={0.9} />
      </mesh>
      {/* dome */}
      <mesh position={[0, 2.3, 0]} castShadow>
        <sphereGeometry args={[2.05, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <TMaterial colorKey="building2" roughness={0.5} metalness={0.1} />
      </mesh>
      {/* glowing ring */}
      <mesh position={[0, 2.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.05, 0.08, 8, 44]} />
        <TMaterial
          colorKey="accent2"
          emissiveKey="accent2"
          glowKey="lampGlow"
          glowScale={2}
          roughness={0.3}
        />
      </mesh>
      <HubCore />
    </Zone>
  );
}

/* ------------------------------------------------------------------ */
/* Projects pavilion — round museum with columns                      */
/* ------------------------------------------------------------------ */

export function ProjectsPavilion() {
  const columns = Array.from({ length: 12 });
  const R = 2.15;
  return (
    <Zone id="projects" label="Projects" position={anchors.projects} labelHeight={4.6}>
      {/* stepped base */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.7, 2.9, 0.4, 40]} />
        <TMaterial colorKey="building1" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.5, 2.6, 0.3, 40]} />
        <TMaterial colorKey="building1" roughness={0.9} />
      </mesh>
      {/* solid inner drum so it reads as a building, not a ring */}
      <mesh position={[0, 1.7, 0]} castShadow>
        <cylinderGeometry args={[1.5, 1.5, 2.2, 32]} />
        <TMaterial colorKey="building1" roughness={0.85} />
      </mesh>
      {/* glowing doorway */}
      <mesh position={[0, 1.35, 2.14]}>
        <planeGeometry args={[0.9, 1.4]} />
        <TMaterial
          colorKey="accent"
          emissiveKey="accent"
          glowKey="lampGlow"
          glowScale={1.4}
          roughness={0.5}
        />
      </mesh>
      {/* columns */}
      {columns.map((_, i) => {
        const a = (i / columns.length) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * R, 1.75, Math.sin(a) * R]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 2.3, 8]} />
            <TMaterial colorKey="building1" roughness={0.8} />
          </mesh>
        );
      })}
      {/* entablature */}
      <mesh position={[0, 3.05, 0]} castShadow>
        <cylinderGeometry args={[2.5, 2.5, 0.3, 40]} />
        <TMaterial colorKey="building1" roughness={0.9} />
      </mesh>
      {/* domed roof */}
      <mesh position={[0, 3.2, 0]} castShadow>
        <coneGeometry args={[2.7, 1.5, 40]} />
        <TMaterial colorKey="building3" roughness={0.9} />
      </mesh>
      {/* finial */}
      <mesh position={[0, 4.35, 0]}>
        <icosahedronGeometry args={[0.28, 0]} />
        <TMaterial
          colorKey="accent"
          emissiveKey="accent"
          glowKey="lampGlow"
          glowScale={2}
        />
      </mesh>
    </Zone>
  );
}

/* ------------------------------------------------------------------ */
/* Career tower — multi-floor building                                */
/* ------------------------------------------------------------------ */

export function CareerTower() {
  return (
    <Zone id="career" label="Career" position={anchors.career} labelHeight={6.2}>
      <RoundedBox args={[3, 5, 2.6]} radius={0.12} smoothness={4} position={[0, 2.5, 0]} castShadow receiveShadow>
        <TMaterial colorKey="building2" roughness={0.85} />
      </RoundedBox>
      {/* roof cap */}
      <RoundedBox args={[3.3, 0.4, 2.9]} radius={0.1} smoothness={4} position={[0, 5.2, 0]} castShadow>
        <TMaterial colorKey="hub" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[0.5, 0.8, 0.5]} radius={0.1} smoothness={3} position={[0, 5.7, 0]} castShadow>
        <TMaterial
          colorKey="accent2"
          emissiveKey="accent2"
          glowKey="lampGlow"
          glowScale={2}
        />
      </RoundedBox>
      {/* front + back windows */}
      <WindowGrid cols={3} rows={4} spacingX={0.8} spacingY={1.05} z={1.32} y0={1.2} />
      <group rotation={[0, Math.PI, 0]}>
        <WindowGrid cols={3} rows={4} spacingX={0.8} spacingY={1.05} z={1.32} y0={1.2} />
      </group>
    </Zone>
  );
}

/* ------------------------------------------------------------------ */
/* Writing booth — small kiosk                                        */
/* ------------------------------------------------------------------ */

export function WritingBooth() {
  return (
    <Zone id="writing" label="Writing" position={anchors.writing} labelHeight={2.9}>
      <RoundedBox args={[2.4, 1.8, 1.8]} radius={0.14} smoothness={4} position={[0, 0.9, 0]} castShadow receiveShadow>
        <TMaterial colorKey="building3" roughness={0.9} />
      </RoundedBox>
      {/* counter opening glow */}
      <mesh position={[0, 1, 0.92]}>
        <planeGeometry args={[1.7, 0.9]} />
        <TMaterial
          colorKey="windowGlow"
          emissiveKey="windowGlow"
          glowKey="lampGlow"
          glowScale={1.4}
          roughness={0.5}
        />
      </mesh>
      {/* striped awning */}
      <mesh position={[0, 1.95, 0.75]} rotation={[-0.5, 0, 0]} castShadow>
        <boxGeometry args={[2.5, 0.12, 1]} />
        <TMaterial colorKey="accent" roughness={0.8} />
      </mesh>
      {/* roof */}
      <RoundedBox args={[2.6, 0.3, 2]} radius={0.1} smoothness={4} position={[0, 2.05, 0]} castShadow>
        <TMaterial colorKey="hub" roughness={0.9} />
      </RoundedBox>
    </Zone>
  );
}

/* ------------------------------------------------------------------ */
/* Contact mailbox                                                    */
/* ------------------------------------------------------------------ */

export function ContactMailbox() {
  return (
    <Zone id="contact" label="Contact" position={anchors.contact} labelHeight={3.2}>
      {/* plinth */}
      <RoundedBox args={[1.5, 0.3, 1.2]} radius={0.08} smoothness={4} position={[0, 0.15, 0]} castShadow receiveShadow>
        <TMaterial colorKey="hub" roughness={0.9} />
      </RoundedBox>
      {/* post */}
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.18, 1.4, 8]} />
        <meshStandardMaterial color="#3a3f46" roughness={0.8} envMapIntensity={0.5} />
      </mesh>
      {/* mailbox body */}
      <RoundedBox args={[1.3, 1.1, 0.9]} radius={0.16} smoothness={4} position={[0, 1.9, 0]} castShadow>
        <TMaterial colorKey="accent" roughness={0.55} />
      </RoundedBox>
      {/* rounded top */}
      <mesh position={[0, 2.45, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.65, 0.65, 1.3, 16, 1, false, 0, Math.PI]} />
        <TMaterial colorKey="accent" roughness={0.55} />
      </mesh>
      {/* glowing slot */}
      <mesh position={[0, 2.05, 0.46]}>
        <planeGeometry args={[0.8, 0.14]} />
        <TMaterial
          colorKey="accent2"
          emissiveKey="accent2"
          glowKey="lampGlow"
          glowScale={2}
          roughness={0.5}
        />
      </mesh>
      {/* flag */}
      <mesh position={[0.7, 2.2, 0]} castShadow>
        <boxGeometry args={[0.08, 0.5, 0.08]} />
        <meshStandardMaterial color="#3a3f46" envMapIntensity={0.5} />
      </mesh>
      <mesh position={[0.55, 2.35, 0]} castShadow>
        <boxGeometry args={[0.3, 0.22, 0.04]} />
        <TMaterial colorKey="accent2" emissiveKey="accent2" glowKey="lampGlow" glowScale={1.5} />
      </mesh>
    </Zone>
  );
}

export function Buildings() {
  return (
    <group>
      <CentralHub />
      <ProjectsPavilion />
      <CareerTower />
      <WritingBooth />
      <ContactMailbox />
    </group>
  );
}
