"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Scene } from "./world/Scene";
import { LoadingScreen } from "./ui/LoadingScreen";
import { Hud } from "./ui/Hud";
import { ZonePanel } from "./ui/ZonePanel";
import { AudioManager } from "./ui/AudioManager";
import { DEFAULT_CAM, DEFAULT_ZOOM } from "@/lib/layout";

export function App() {
  return (
    <div style={{ position: "fixed", inset: 0 }}>
      <Canvas
        shadows
        orthographic
        dpr={[1, 1.8]}
        camera={{ position: DEFAULT_CAM, zoom: DEFAULT_ZOOM, near: 0.1, far: 1000 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        onCreated={({ scene, camera }) => {
          if (typeof window !== "undefined") {
            (window as unknown as { __scene: unknown }).__scene = scene;
            (window as unknown as { __cam: unknown }).__cam = camera;
          }
        }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      <Hud />
      <ZonePanel />
      <AudioManager />
      <LoadingScreen />
    </div>
  );
}
