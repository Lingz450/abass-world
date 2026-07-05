"use client";

import * as React from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { VIEW_SIZE } from "@/lib/layout";

/**
 * Explicitly manages the orthographic frustum from the viewport aspect ratio.
 * Without this the ortho camera can default to a ±1 frustum (degenerate zoom).
 */
export function CameraSetup() {
  const camera = useThree((s) => s.camera) as THREE.OrthographicCamera;
  const size = useThree((s) => s.size);

  React.useEffect(() => {
    const aspect = size.width / size.height;
    camera.left = (-VIEW_SIZE * aspect) / 2;
    camera.right = (VIEW_SIZE * aspect) / 2;
    camera.top = VIEW_SIZE / 2;
    camera.bottom = -VIEW_SIZE / 2;
    camera.updateProjectionMatrix();
  }, [camera, size]);

  return null;
}
