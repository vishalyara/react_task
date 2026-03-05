import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { entities } from "../data/entities";

export default function MetricChart() {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <BarChart data={entities.slice(0, 20)}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          <Bar dataKey="metricA" fill="#8884d8" />
          <Bar dataKey="metricB" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
