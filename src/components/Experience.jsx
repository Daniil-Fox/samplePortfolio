import { RigidBody, useRapier } from "@react-three/rapier";
import {
  Box,
  OrbitControls,
  Sphere,
  Environment,
  Lightformer,
} from "@react-three/drei";

import { Pointer } from "./Pointer";

import * as THREE from "three";
import { Cube } from "./Cube";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export function Experience({ vec = new THREE.Vector3() }) {
  const sphereApi = useRef();
  const radius = 3;
  const sizeCube = 1;
  const cubes = [];

  const countOfSquares = Math.round(
    (((4 * Math.PI * radius * radius) / sizeCube) * sizeCube) / 2
  );

  for (let i = 0; i < countOfSquares; i++) {
    cubes.push(<Cube size={sizeCube} key={i} sphereApi={sphereApi} />);
  }
  return (
    <group>
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={4}
            rotation-x={Math.PI / 2}
            position={[0, 5, -9]}
            scale={2}
          />
          <Lightformer
            form="circle"
            intensity={2}
            rotation-y={Math.PI / 2}
            position={[-5, 1, -1]}
            scale={2}
          />
          <Lightformer
            form="circle"
            intensity={2}
            rotation-y={Math.PI / 2}
            position={[-5, -1, -1]}
            scale={2}
          />
          <Lightformer
            form="circle"
            intensity={2}
            rotation-y={-Math.PI / 2}
            position={[10, 1, 0]}
            scale={8}
          />
        </group>
      </Environment>
      <ambientLight intensity={2} />
      <Pointer radius={radius} />

      {cubes.map((item) => item)}
    </group>
  );
}
