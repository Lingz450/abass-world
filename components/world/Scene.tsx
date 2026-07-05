"use client";

import { ContactShadows, Stars } from "@react-three/drei";
import { CameraSetup } from "./CameraSetup";
import { Lights } from "./Lights";
import { Island } from "./Island";
import { Props } from "./Props";
import { Buildings } from "./Buildings";
import { Nameboard } from "./Nameboard";
import { Avatar } from "./Avatar";
import { Rig } from "./Rig";
import { useWorld } from "@/store/useWorld";

export function Scene() {
  const theme = useWorld((s) => s.theme);
  return (
    <>
      <CameraSetup />
      <Lights />
      {theme === "night" ? (
        <Stars radius={80} depth={40} count={1400} factor={4} saturation={0} fade speed={0.5} />
      ) : null}

      <Island />
      <Props />
      <Buildings />
      <Nameboard />
      <Avatar />

      <ContactShadows
        position={[0, 0.06, 0]}
        opacity={0.45}
        scale={40}
        blur={2.4}
        far={12}
        resolution={512}
        color="#000000"
      />

      <Rig />
    </>
  );
}
