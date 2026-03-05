import { Sphere } from "@react-three/drei";
import { useEntityStore } from "../store/useEntityStore";

export default function EntityPoint({ entity }) {
  const setSelectedEntity = useEntityStore((state) => state.setSelectedEntity);

  const getColor = () => {
    if (entity.status === "active") return "green";
    if (entity.status === "idle") return "yellow";
    return "red";
  };

  return (
    <Sphere
      args={[0.3, 16, 16]}
      position={[entity.x, entity.y, entity.z]}
      onClick={() => setSelectedEntity(entity)}
    >
      <meshStandardMaterial color={getColor()} />
    </Sphere>
  );
}
