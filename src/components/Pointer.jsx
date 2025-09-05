import * as THREE from "three";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BallCollider, RigidBody } from "@react-three/rapier";
import { Sphere } from "@react-three/drei";

export function Pointer({ vec = new THREE.Vector3(), radius }) {
  const ref = useRef();
  useFrame(({ pointer, viewport }) => {
    ref.current?.setNextKinematicTranslation(
      vec.set(
        (pointer.x * viewport.width) / 8,
        (pointer.y * viewport.height) / 8,
        0
      )
    );
  });
  return (
    <RigidBody type="kinematicPosition" colliders={"ball"} ref={ref}>
      <Sphere args={[radius]}>
        <meshStandardMaterial
          color="transparent"
          emissive="skyblue"
          emissiveIntensity={10}
          transparent={true}
          opacity={0.7}
        />
        <pointLight color="skyblue" intensity={50} distance={5} />
      </Sphere>
    </RigidBody>
  );
}
