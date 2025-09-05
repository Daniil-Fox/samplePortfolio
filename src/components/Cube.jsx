import { RigidBody } from "@react-three/rapier";
import { useRef, useMemo } from "react";
import { MeshTransmissionMaterial, RoundedBox } from "@react-three/drei";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

export function Cube({
  vec = new THREE.Vector3(),
  position,
  r = THREE.MathUtils.randFloatSpread,
  size,
}) {
  const api = useRef();
  const pos = useMemo(() => position || [r(10), r(10), r(10)], []);
  const [colorMap, normalMap, roughnessMap] = useLoader(THREE.TextureLoader, [
    "./map.png",
    "./graphite_normal_map.png",
    "./graphite_roughness_map.png",
  ]);
  useFrame(() => {
    if (api.current) {
      const posCube = api.current.translation();

      api.current.applyImpulse(vec.copy(posCube).negate().multiplyScalar(0.04));
    }
  });
  return (
    <RigidBody
      ref={api}
      linearDamping={4}
      angularDamping={5}
      friction={0.2}
      position={pos}
    >
      <RoundedBox args={[size]}>
        {/* <MeshTransmissionMaterial
          clearcoat={1}
          thickness={0.3}
          anisotropicBlur={0.1}
          chromaticAberration={0.1}
          samples={8}
          resolution={512}
        /> */}
        <meshStandardMaterial
          metalness={0.2}
          roughness={0.5}
          map={colorMap}
          roughnessMap={roughnessMap}
          normalMap={normalMap}
        />
      </RoundedBox>
    </RigidBody>
  );
}
