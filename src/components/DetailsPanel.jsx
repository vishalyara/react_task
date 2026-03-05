import { useEntityStore } from "../store/useEntityStore";

export default function DetailsPanel() {
  const entity = useEntityStore((state) => state.selectedEntity);

  if (!entity) {
    return <div>Select an entity</div>;
  }

  return (
    <div>
      <h2>{entity.name}</h2>

      <p>Metric A: {entity.metricA}</p>
      <p>Metric B: {entity.metricB}</p>
      <p>Status: {entity.status}</p>

      <p>
        Position:
        {entity.x.toFixed(2)},{entity.y.toFixed(2)},{entity.z.toFixed(2)}
      </p>
    </div>
  );
}
