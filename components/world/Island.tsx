"use client";

import * as React from "react";
import type { ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { TMaterial } from "./Themed";
import { anchors, ISLAND } from "@/lib/layout";
import { useWorld } from "@/store/useWorld";

/** Rounded-rectangle in plan view — flat top, rounded corners (toy-island look). */
function roundedRectShape(w: number, d: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -d / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + d - r);
  s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  s.lineTo(x + r, y + d);
  s.quadraticCurveTo(x, y + d, x, y + d - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function useSlabGeometry(w: number, d: number, h: number, r: number, bevel: number) {
  return React.useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(roundedRectShape(w, d, r), {
      depth: h,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 3,
      curveSegments: 12,
    });
    // Extrude runs along +z; rotate so it runs down along -y with the flat top at y=0.
    geo.rotateX(Math.PI / 2);
    geo.translate(0, bevel * 0.5, 0);
    geo.computeVertexNormals();
    return geo;
  }, [w, d, h, r, bevel]);
}

function Path({ to }: { to: [number, number, number] }) {
  const [x, , z] = to;
  const len = Math.hypot(x, z);
  const angle = Math.atan2(x, z);
  return (
    <mesh position={[x / 2, 0.5, z / 2]} rotation={[0, angle, 0]} receiveShadow>
      <boxGeometry args={[2.3, 0.16, len + 1]} />
      <TMaterial colorKey="path" roughness={1} />
    </mesh>
  );
}

export function Island() {
  const setMoveTarget = useWorld((s) => s.setMoveTarget);
  const grassGeo = useSlabGeometry(ISLAND.w, ISLAND.d, ISLAND.h, ISLAND.radius, 0.35);
  const soilGeo = useSlabGeometry(ISLAND.w - 1.6, ISLAND.d - 1.6, 2.2, ISLAND.radius, 0.3);

  const onGround = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const p = e.point;
    setMoveTarget([p.x, 0, p.z]);
  };

  return (
    <group>
      {/* Grass slab — flat top at y=0 */}
      <mesh geometry={grassGeo} receiveShadow onPointerDown={onGround}>
        <TMaterial colorKey="grass" roughness={1} />
      </mesh>

      {/* Soil underside for the floating-island look */}
      <mesh geometry={soilGeo} position={[0, -ISLAND.h, 0]}>
        <TMaterial colorKey="soil" roughness={1} />
      </mesh>

      {/* Paths from the central hub out to each zone */}
      {Object.entries(anchors).map(([id, pos]) =>
        id === "about" ? null : <Path key={id} to={pos} />,
      )}

      {/* Ring plaza under the hub */}
      <mesh position={[0, 0.52, 0]} receiveShadow>
        <cylinderGeometry args={[3.8, 3.8, 0.16, 56]} />
        <TMaterial colorKey="path" roughness={1} />
      </mesh>
      {/* raised grass lip framing the plaza */}
      <mesh position={[0, 0.5, 0]} receiveShadow>
        <cylinderGeometry args={[4.3, 4.3, 0.14, 56]} />
        <TMaterial colorKey="grassEdge" roughness={1} />
      </mesh>
    </group>
  );
}
