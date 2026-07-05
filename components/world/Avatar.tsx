"use client";

import * as React from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useWorld } from "@/store/useWorld";
import { TMaterial } from "./Themed";

const BOUND_X = 10.5;
const BOUND_Z = 9;
const SPEED = 5.5;

/**
 * A small low-poly character that walks toward wherever the player clicks on the
 * ground (moveTarget). WASD / arrow keys nudge the target for keyboard control.
 */
export function Avatar() {
  const group = React.useRef<THREE.Group>(null);
  const legL = React.useRef<THREE.Mesh>(null);
  const legR = React.useRef<THREE.Mesh>(null);
  const moveTarget = useWorld((s) => s.moveTarget);
  const setMoveTarget = useWorld((s) => s.setMoveTarget);
  const phase = useWorld((s) => s.phase);

  const pos = React.useRef(new THREE.Vector3(0, 0, 4));
  const keys = React.useRef<Record<string, boolean>>({});
  const walkTime = React.useRef(0);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = true;
    };
    const up = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g || phase !== "explore") return;

    // Keyboard nudges the move target relative to current position.
    const k = keys.current;
    const kx = (k["d"] || k["arrowright"] ? 1 : 0) - (k["a"] || k["arrowleft"] ? 1 : 0);
    const kz = (k["s"] || k["arrowdown"] ? 1 : 0) - (k["w"] || k["arrowup"] ? 1 : 0);
    if (kx !== 0 || kz !== 0) {
      setMoveTarget([
        pos.current.x + kx * 2.2,
        0,
        pos.current.z + kz * 2.2,
      ]);
    }

    let moving = false;
    if (moveTarget) {
      const tgt = new THREE.Vector3(
        THREE.MathUtils.clamp(moveTarget[0], -BOUND_X, BOUND_X),
        0,
        THREE.MathUtils.clamp(moveTarget[2], -BOUND_Z, BOUND_Z),
      );
      const flat = new THREE.Vector3(pos.current.x, 0, pos.current.z);
      const dir = tgt.clone().sub(flat);
      const dist = dir.length();
      if (dist > 0.12) {
        dir.normalize();
        const step = Math.min(SPEED * dt, dist);
        pos.current.x += dir.x * step;
        pos.current.z += dir.z * step;
        const targetAngle = Math.atan2(dir.x, dir.z);
        g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetAngle, Math.min(1, dt * 10));
        moving = true;
      }
    }

    g.position.set(pos.current.x, 0, pos.current.z);

    // walk cycle
    if (moving) {
      walkTime.current += dt * 12;
      const swing = Math.sin(walkTime.current) * 0.5;
      if (legL.current) legL.current.rotation.x = swing;
      if (legR.current) legR.current.rotation.x = -swing;
      g.position.y = Math.abs(Math.sin(walkTime.current)) * 0.06;
    } else {
      if (legL.current) legL.current.rotation.x *= 0.8;
      if (legR.current) legR.current.rotation.x *= 0.8;
    }
  });

  return (
    <group ref={group} position={[0, 0, 4]}>
      {/* legs */}
      <mesh ref={legL} position={[-0.14, 0.35, 0]} castShadow>
        <boxGeometry args={[0.18, 0.5, 0.18]} />
        <meshStandardMaterial color="#2b2f36" envMapIntensity={0.5} />
      </mesh>
      <mesh ref={legR} position={[0.14, 0.35, 0]} castShadow>
        <boxGeometry args={[0.18, 0.5, 0.18]} />
        <meshStandardMaterial color="#2b2f36" envMapIntensity={0.5} />
      </mesh>
      {/* torso */}
      <mesh position={[0, 0.95, 0]} castShadow>
        <capsuleGeometry args={[0.26, 0.5, 4, 12]} />
        <TMaterial colorKey="accent" roughness={0.5} />
      </mesh>
      {/* head */}
      <mesh position={[0, 1.55, 0]} castShadow>
        <icosahedronGeometry args={[0.28, 2]} />
        <meshStandardMaterial color="#f0d9b5" roughness={0.7} envMapIntensity={0.5} />
      </mesh>
      {/* little visor */}
      <mesh position={[0, 1.57, 0.22]}>
        <boxGeometry args={[0.32, 0.12, 0.12]} />
        <TMaterial
          colorKey="accent2"
          emissiveKey="accent2"
          glowKey="lampGlow"
          glowScale={1.5}
        />
      </mesh>
    </group>
  );
}
