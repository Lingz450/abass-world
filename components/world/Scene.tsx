"use client";

import { ContactShadows, Environment, Lightformer, Stars } from "@react-three/drei";
import {
  EffectComposer,
  N8AO,
  Bloom,
  SMAA,
  Vignette,
  TiltShift2,
  HueSaturation,
  BrightnessContrast,
  ToneMapping,
} from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { CameraSetup } from "./CameraSetup";
import { Lights } from "./Lights";
import { Island } from "./Island";
import { Props } from "./Props";
import { Buildings } from "./Buildings";
import { Nameboard } from "./Nameboard";
import { Avatar } from "./Avatar";
import { Rig } from "./Rig";
import { useWorld } from "@/store/useWorld";

/**
 * Self-contained studio environment (no external HDRI download) built from
 * soft area lights. This is what gives the matte-clay sheen on every surface —
 * the diffuse image-based lighting a plain three-point rig can't produce.
 * Baked once per theme (keyed) so it costs nothing per frame.
 */
function StudioEnv() {
  const theme = useWorld((s) => s.theme);
  const warm = theme === "day" ? "#fff2df" : "#4c5a86";
  const fill = theme === "day" ? "#dcefff" : "#26304e";
  return (
    <Environment key={theme} resolution={256} frames={1}>
      {/* big soft key from above */}
      <Lightformer
        form="rect"
        intensity={theme === "day" ? 2.2 : 0.7}
        color={warm}
        position={[4, 8, 3]}
        scale={[12, 12, 1]}
        target={[0, 0, 0]}
      />
      {/* cool sky fill */}
      <Lightformer
        form="rect"
        intensity={theme === "day" ? 1.1 : 0.5}
        color={fill}
        position={[-6, 5, -4]}
        scale={[10, 10, 1]}
        target={[0, 0, 0]}
      />
      {/* low rim to separate silhouettes from the sky */}
      <Lightformer
        form="circle"
        intensity={theme === "day" ? 0.9 : 0.35}
        color={fill}
        position={[0, 1.5, -10]}
        scale={[8, 8, 1]}
        target={[0, 1, 0]}
      />
    </Environment>
  );
}

export function Scene() {
  const theme = useWorld((s) => s.theme);
  return (
    <>
      <CameraSetup />
      <Lights />
      <StudioEnv />
      {theme === "night" ? (
        <Stars radius={80} depth={40} count={1400} factor={4} saturation={0} fade speed={0.5} />
      ) : null}

      <Island />
      <Props />
      <Buildings />
      <Nameboard />
      <Avatar />

      <ContactShadows
        position={[0, 0.055, 0]}
        opacity={theme === "day" ? 0.5 : 0.7}
        scale={44}
        blur={3.2}
        far={14}
        resolution={1024}
        color={theme === "day" ? "#3a2f24" : "#000000"}
      />

      <Rig />

      <EffectComposer multisampling={0} enableNormalPass>
        {/* Ambient occlusion — the crevice shadows that read as soft clay */}
        <N8AO
          aoRadius={2.2}
          distanceFalloff={1.0}
          intensity={theme === "day" ? 2.6 : 2.0}
          color={theme === "day" ? "#2a2018" : "#05060a"}
          halfRes
        />
        {/* Glow on emissive lamps / screens (mostly visible at night) */}
        <Bloom
          mipmapBlur
          luminanceThreshold={theme === "day" ? 0.9 : 0.55}
          luminanceSmoothing={0.25}
          intensity={theme === "day" ? 0.35 : 0.9}
          radius={0.7}
        />
        {/* Miniature / diorama focus fall-off */}
        <TiltShift2 blur={0.14} />
        {/* Warm cinematic grade */}
        <HueSaturation saturation={0.08} hue={0} />
        <BrightnessContrast brightness={0} contrast={0.06} />
        <Vignette offset={0.32} darkness={theme === "day" ? 0.42 : 0.62} eskil={false} />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        <SMAA />
      </EffectComposer>
    </>
  );
}
