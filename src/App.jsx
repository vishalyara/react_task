import Scene3D from "./components/Scene3D";
import DetailsPanel from "./components/DetailsPanel";
import MetricChart from "./components/MetricChart";

export default function App() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "3fr 1fr",
        gridTemplateRows: "1fr 300px",
        height: "100vh",
      }}
    >
      <div>
        <Scene3D />
      </div>

      <div>
        <DetailsPanel />
      </div>

      <div style={{ gridColumn: "span 2" }}>
        <MetricChart />
      </div>
    </div>
  );
}
