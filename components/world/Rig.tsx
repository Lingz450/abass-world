"use client";

import * as React from "react";
import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useWorld } from "@/store/useWorld";
import { zones } from "@/lib/content";
import { DEFAULT_CAM, DEFAULT_TARGET, DEFAULT_ZOOM, FOCUS_ZOOM } from "@/lib/layout";

const ISO_OFFSET = new THREE.Vector3(...DEFAULT_CAM);

interface Flight {
  start: number;
  dur: number;
  fromPos: THREE.Vector3;
  toPos: THREE.Vector3;
  fromTgt: THREE.Vector3;
  toTgt: THREE.Vector3;
  fromZoom: number;
  toZoom: number;
  /** user wheel / drag aborts the flight (used for intro + return-to-overview) */
  cancellable: boolean;
}

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/**
 * Camera controller with a proper flight system:
 * - cinematic fly-in when you first enter the world
 * - smooth flight to a building when its zone opens
 * - smooth return to the overview when the panel closes
 * - otherwise, full free orbit + scroll zoom (sane zoom range for ortho)
 */
export function Rig() {
  const controls = React.useRef<React.ComponentRef<typeof OrbitControls>>(null);
  const gl = useThree((s) => s.gl);
  const activeZone = useWorld((s) => s.activeZone);
  const phase = useWorld((s) => s.phase);

  const flight = React.useRef<Flight | null>(null);
  const prevZone = React.useRef<typeof activeZone>(null);
  const introDone = React.useRef(false);

  const beginFlight = React.useCallback(
    (
      cam: THREE.OrthographicCamera,
      tgt: THREE.Vector3,
      toPos: THREE.Vector3,
      toTgt: THREE.Vector3,
      toZoom: number,
      dur: number,
      cancellable: boolean,
    ) => {
      flight.current = {
        start: performance.now(),
        dur,
        fromPos: cam.position.clone(),
        toPos,
        fromTgt: tgt.clone(),
        toTgt,
        fromZoom: cam.zoom,
        toZoom,
        cancellable,
      };
    },
    [],
  );

  // Cinematic intro: sweep in from a rotated, pulled-back vantage on first enter.
  React.useEffect(() => {
    if (phase !== "explore" || introDone.current) return;
    introDone.current = true;
    const c = controls.current;
    if (!c) return;
    const cam = c.object as THREE.OrthographicCamera;

    const toTgt = new THREE.Vector3(...DEFAULT_TARGET);
    const toPos = toTgt.clone().add(ISO_OFFSET);
    // Start: orbit rotated ~120°, slightly higher, zoomed out.
    const startOffset = ISO_OFFSET.clone()
      .applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI * 0.66)
      .multiplyScalar(1.15);
    startOffset.y += 14;
    cam.position.copy(toTgt).add(startOffset);
    cam.zoom = 0.45;
    cam.updateProjectionMatrix();
    c.target.copy(toTgt);

    beginFlight(cam, c.target, toPos, toTgt, DEFAULT_ZOOM, 3000, true);
  }, [phase, beginFlight]);

  // Zone focus / unfocus flights.
  React.useEffect(() => {
    const c = controls.current;
    if (!c) return;
    const cam = c.object as THREE.OrthographicCamera;

    if (activeZone) {
      const z = zones.find((zz) => zz.id === activeZone);
      if (z) {
        const toTgt = new THREE.Vector3(...z.target);
        const toPos = toTgt.clone().add(ISO_OFFSET);
        beginFlight(cam, c.target, toPos, toTgt, FOCUS_ZOOM, 1100, false);
      }
    } else if (prevZone.current) {
      // Panel just closed — glide back to the overview (user input cancels).
      const toTgt = new THREE.Vector3(...DEFAULT_TARGET);
      const toPos = toTgt.clone().add(ISO_OFFSET);
      beginFlight(cam, c.target, toPos, toTgt, DEFAULT_ZOOM, 1100, true);
    }
    prevZone.current = activeZone;
  }, [activeZone, beginFlight]);

  // User input cancels cancellable flights so control is never wrestled away.
  React.useEffect(() => {
    const el = gl.domElement;
    const cancel = () => {
      if (flight.current?.cancellable) flight.current = null;
    };
    el.addEventListener("wheel", cancel, { passive: true });
    el.addEventListener("pointerdown", cancel, { passive: true });
    return () => {
      el.removeEventListener("wheel", cancel);
      el.removeEventListener("pointerdown", cancel);
    };
  }, [gl]);

  useFrame(() => {
    const c = controls.current;
    if (!c) return;
    const cam = c.object as THREE.OrthographicCamera;

    const f = flight.current;
    if (f) {
      c.enabled = false;
      const t = Math.min((performance.now() - f.start) / f.dur, 1);
      const k = easeInOutCubic(t);
      cam.position.lerpVectors(f.fromPos, f.toPos, k);
      c.target.lerpVectors(f.fromTgt, f.toTgt, k);
      cam.zoom = THREE.MathUtils.lerp(f.fromZoom, f.toZoom, k);
      cam.updateProjectionMatrix();
      if (t >= 1) flight.current = null;
    } else {
      // Free control whenever no panel is open; locked while reading a zone.
      c.enabled = phase === "explore" && !activeZone;
    }
    c.update();
  });

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      zoomSpeed={0.9}
      rotateSpeed={0.85}
      minZoom={0.45}
      maxZoom={4}
      minPolarAngle={0.2}
      maxPolarAngle={1.35}
      target={DEFAULT_TARGET}
    />
  );
}
