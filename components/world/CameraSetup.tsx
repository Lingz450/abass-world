"use client";

import * as React from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { VIEW_SIZE } from "@/lib/layout";

/** World units that must always fit horizontally (island width + margin). */
const MIN_HORIZONTAL = 28;

/**
 * Explicitly manages the orthographic frustum from the viewport aspect ratio.
 * On narrow (portrait / mobile) screens the vertical view size grows so the
 * whole island still fits across the width.
 */
export function CameraSetup() {
  const camera = useThree((s) => s.camera) as THREE.OrthographicCamera;
  const size = useThree((s) => s.size);

  React.useEffect(() => {
    const aspect = size.width / size.height;
    const v = Math.max(VIEW_SIZE, MIN_HORIZONTAL / aspect);
    camera.left = (-v * aspect) / 2;
    camera.right = (v * aspect) / 2;
    camera.top = v / 2;
    camera.bottom = -v / 2;
    camera.updateProjectionMatrix();
  }, [camera, size]);

  return null;
}
