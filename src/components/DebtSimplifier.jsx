import { useState, useMemo } from "react";
import ReactFlow, { Background, Controls, MiniMap } from "reactflow";
import "reactflow/dist/style.css";
import { useExpenses } from "../context/ExpenseContext";
import { calculateDebts } from "../utils/debtSimplifier";

export default function DebtSimplifier() {
  const { expenses, roommates } = useExpenses();
  const [view, setView] = useState("simplified");
  const { rawDebts, simplified } = useMemo(() => calculateDebts(expenses), [expenses]);
  const activeDebts = view === "raw" ? rawDebts : simplified;

  function getCirclePositions(count) {
    const cx = 400, cy = 300, radius = 220;
    return Array.from({ length: count }, (_, i) => {
      const angle = (2 * Math.PI * i) / count - Math.PI / 2;
      return { x: cx + radius * Math.cos(angle) - 60, y: cy + radius * Math.sin(angle) - 20 };
    });
  }

  const positions = getCirclePositions(roommates.length);

  const nodes = roommates.map((name, i) => ({
    id: name,
    data: { label: name },
    position: positions[i],
    style: { background: "#313244", color: "#cdd6f4", border: "2px solid #cba6f7", borderRadius: "50%", width: 80, height: 80, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "0.9rem" },
  }));

  const edges = activeDebts.map((debt, i) => ({
    id: `edge-${i}`,
    source: debt.from,
    target: debt.to,
    label: `₹${debt.amount}`,
    animated: view === "simplified",
    style: { stroke: view === "simplified" ? "#a6e3a1" : "#f38ba8", strokeWidth: 2 },
    labelStyle: { fill: "#cdd6f4", fontSize: 12, fontWeight: "600" },
    labelBgStyle: { fill: "#1e1e2e", fillOpacity: 0.9 },
    markerEnd: { type: "arrowclosed", color: view === "simplified" ? "#a6e3a1" : "#f38ba8" },
  }));

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Debt Simplifier</h1>
      <p style={styles.sub}>Visualize and minimize the transactions needed to settle all debts</p>
      <div style={styles.toggleRow}>
        <button style={{ ...styles.toggleBtn, ...(view === "raw" ? styles.rawActive : {}) }} onClick={() => setView("raw")}>
          🕸️ Raw Debts ({rawDebts.length} transactions)
        </button>
        <button style={{ ...styles.toggleBtn, ...(view === "simplified" ? styles.simpActive : {}) }} onClick={() => setView("simplified")}>
          ✅ Simplified ({simplified.length} transactions)
        </button>
      </div>
      <div style={styles.infoBar}>
        {view === "simplified"
          ? <span style={{ color: "#a6e3a1" }}>✨ Reduced {rawDebts.length} transactions down to <strong>{simplified.length}</strong> — saving {rawDebts.length - simplified.length} unnecessary payments!</span>
          : <span style={{ color: "#f38ba8" }}>⚠️ Messy view — all individual debts before simplification.</span>}
      </div>
      <div style={styles.canvas}>
        <ReactFlow nodes={nodes} edges={edges} fitView proOptions={{ hideAttribution: true }}>
          <Background color="#313244" gap={24} />
          <Controls style={{ background: "#1e1e2e", border: "1px solid #313244" }} />
          <MiniMap nodeColor="#cba6f7" maskColor="rgba(30,30,46,0.8)" style={{ background: "#181825", border: "1px solid #313244" }} />
        </ReactFlow>
      </div>
      <div style={styles.listSection}>
        <h2 style={styles.listTitle}>{view === "simplified" ? "💸 Settlement Instructions" : "📋 All Individual Debts"}</h2>
        {activeDebts.length === 0
          ? <p style={{ color: "#585b70" }}>Everyone is settled up! 🎉</p>
          : activeDebts.map((debt, i) => (
            <div key={i} style={styles.debtRow}>
              <span style={styles.fromName}>{debt.from}</span>
              <span style={styles.arrow}>→ pays →</span>
              <span style={styles.toName}>{debt.to}</span>
              <span style={styles.debtAmount}>₹{debt.amount.toLocaleString("en-IN")}</span>
            </div>
          ))}
      </div>
    </div>
  );
}

const styles = {
  page: { padding: "2rem 3rem", color: "#cdd6f4" },
  heading: { fontSize: "1.8rem", fontWeight: "700", margin: 0, color: "#cba6f7" },
  sub: { color: "#585b70", margin: "0.3rem 0 1.5rem" },
  toggleRow: { display: "flex", gap: "1rem", marginBottom: "1rem" },
  toggleBtn: { padding: "0.6rem 1.4rem", background: "#1e1e2e", border: "1px solid #313244", borderRadius: "8px", color: "#a6adc8", cursor: "pointer", fontSize: "0.95rem", fontWeight: "500" },
  rawActive: { borderColor: "#f38ba8", color: "#f38ba8" },
  simpActive: { borderColor: "#a6e3a1", color: "#a6e3a1" },
  infoBar: { background: "#181825", borderRadius: "8px", padding: "0.8rem 1.2rem", marginBottom: "1.5rem", border: "1px solid #313244", fontSize: "0.9rem" },
  canvas: { height: "500px", borderRadius: "14px", overflow: "hidden", border: "1px solid #313244", background: "#181825" },
  listSection: { marginTop: "2rem" },
  listTitle: { fontSize: "1.1rem", fontWeight: "600", marginBottom: "1rem" },
  debtRow: { display: "flex", alignItems: "center", gap: "0.8rem", padding: "0.7rem 1rem", background: "#181825", borderRadius: "8px", marginBottom: "0.5rem", border: "1px solid #313244" },
  fromName: { fontWeight: "700", color: "#f38ba8", minWidth: "80px" },
  arrow: { color: "#585b70", fontSize: "0.85rem" },
  toName: { fontWeight: "700", color: "#a6e3a1", minWidth: "80px" },
  debtAmount: { marginLeft: "auto", fontWeight: "700", color: "#cba6f7", fontSize: "1rem" },
};