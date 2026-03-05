import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { entities } from "../data/entities";
import EntityPoint from "./EntityPoint";

export default function Scene3D() {
  return (
    <Canvas camera={{ position: [15, 15, 15] }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />

      {entities.map((entity) => (
        <EntityPoint key={entity.id} entity={entity} />
      ))}

      <OrbitControls />
    </Canvas>
  );
}
