import { Canvas } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";
import { Suspense } from "react";
import { Experience } from "./components/Experience";
import "./App.css";
export function App() {
  return (
    <Canvas shadows camera={{ position: [0, 0, 8], fov: 75 }}>
      <Suspense>
        <Physics gravity={[0, 0, 0]}>
          <Experience />
        </Physics>
      </Suspense>
    </Canvas>
  );
}
