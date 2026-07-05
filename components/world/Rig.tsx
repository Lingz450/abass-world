"use client";

import * as React from "react";
import { OrbitControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useWorld } from "@/store/useWorld";
import { zones } from "@/lib/content";
import { DEFAULT_CAM, DEFAULT_TARGET, DEFAULT_ZOOM, FOCUS_ZOOM } from "@/lib/layout";

const ISO_OFFSET = new THREE.Vector3(...DEFAULT_CAM);

/**
 * Orthographic camera controller. Free orbit while exploring; on zone focus it
 * flies to that zone's vantage, zooms in, and locks input until the panel closes.
 */
export function Rig() {
  const controls = React.useRef<React.ComponentRef<typeof OrbitControls>>(null);
  const activeZone = useWorld((s) => s.activeZone);
  const phase = useWorld((s) => s.phase);

  const camGoal = React.useRef(new THREE.Vector3());
  const tgtGoal = React.useRef(new THREE.Vector3(...DEFAULT_TARGET));

  useFrame((state, dt) => {
    const c = controls.current;
    if (!c) return;
    const cam = state.camera as THREE.OrthographicCamera;
    const k = Math.min(1, dt * 2.4);

    if (activeZone) {
      const z = zones.find((zz) => zz.id === activeZone);
      if (z) {
        c.enabled = false;
        // Keep the isometric angle; pan so the zone is centered, then zoom in.
        tgtGoal.current.set(...z.target);
        camGoal.current.copy(tgtGoal.current).add(ISO_OFFSET);
        state.camera.position.lerp(camGoal.current, k);
        c.target.lerp(tgtGoal.current, k);
        cam.zoom = THREE.MathUtils.lerp(cam.zoom, FOCUS_ZOOM, k);
        cam.updateProjectionMatrix();
      }
    } else {
      c.enabled = phase === "explore";
    }
    c.update();
  });

  // When a panel closes, ease the zoom back out to the overview.
  React.useEffect(() => {
    if (activeZone !== null) return;
    const cam = controls.current?.object as THREE.OrthographicCamera | undefined;
    if (!cam) return;
    let raf = 0;
    const step = () => {
      cam.zoom = THREE.MathUtils.lerp(cam.zoom, DEFAULT_ZOOM, 0.12);
      cam.updateProjectionMatrix();
      if (Math.abs(cam.zoom - DEFAULT_ZOOM) > 0.4) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [activeZone]);

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      minZoom={12}
      maxZoom={70}
      minPolarAngle={0.2}
      maxPolarAngle={1.35}
      target={DEFAULT_TARGET}
    />
  );
}
