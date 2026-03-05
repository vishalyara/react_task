export const entities = Array.from({ length: 200 }, (_, i) => ({
  id: i,
  name: `Entity ${i}`,
  x: Math.random() * 20 - 10,
  y: Math.random() * 20 - 10,
  z: Math.random() * 20 - 10,
  metricA: Math.floor(Math.random() * 100),
  metricB: Math.floor(Math.random() * 100),
  status: ["active", "idle", "fault"][Math.floor(Math.random() * 3)],
}));
