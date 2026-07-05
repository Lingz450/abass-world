"use client";

import * as React from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useWorld } from "@/store/useWorld";
import { getPalette } from "@/lib/palette";

/**
 * Scene atmosphere: background, fog, and lights that lerp smoothly
 * between the day and night palettes when the theme is toggled.
 */
export function Lights() {
  const theme = useWorld((s) => s.theme);
  const { scene } = useThree();

  const dirRef = React.useRef<THREE.DirectionalLight>(null);
  const ambRef = React.useRef<THREE.AmbientLight>(null);
  const hemiRef = React.useRef<THREE.HemisphereLight>(null);

  // Camera orbits ~40 units out; keep fog beyond the island so it only softens the horizon.
  const bg = React.useRef(new THREE.Color("#0a1020"));
  const fog = React.useRef(new THREE.Fog("#0c1526", 55, 130));

  React.useEffect(() => {
    scene.background = bg.current;
    scene.fog = fog.current;
  }, [scene]);

  useFrame((_, dt) => {
    const p = getPalette(theme);
    const k = Math.min(1, dt * 2.4);
    bg.current.lerp(new THREE.Color(p.sky), k);
    fog.current.color.lerp(new THREE.Color(p.fog), k);

    if (dirRef.current) {
      dirRef.current.intensity = THREE.MathUtils.lerp(dirRef.current.intensity, p.sun, k);
      dirRef.current.color.lerp(new THREE.Color(p.sunColor), k);
    }
    if (ambRef.current) {
      ambRef.current.intensity = THREE.MathUtils.lerp(ambRef.current.intensity, p.ambient, k);
    }
    if (hemiRef.current) {
      hemiRef.current.color.lerp(new THREE.Color(p.hemiSky), k);
      hemiRef.current.groundColor.lerp(new THREE.Color(p.hemiGround), k);
    }
  });

  return (
    <>
      <ambientLight ref={ambRef} intensity={0.22} />
      <hemisphereLight ref={hemiRef} intensity={0.7} />
      <directionalLight
        ref={dirRef}
        position={[10, 16, 8]}
        intensity={0.35}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={22}
        shadow-camera-bottom={-22}
        shadow-camera-near={0.5}
        shadow-camera-far={60}
        shadow-bias={-0.0004}
      />
    </>
  );
}
