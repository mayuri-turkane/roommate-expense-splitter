import { useExpenses } from "../context/ExpenseContext";
import { calculateDebts } from "../utils/debtSimplifier";
import { TrendingUp, TrendingDown, IndianRupee, Clock } from "lucide-react";

export default function Dashboard({ setActivePage }) {
  const { expenses, roommates } = useExpenses();
  const { balances, simplified } = calculateDebts(expenses);
  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const fmt = (n) => "₹" + Math.abs(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Dashboard</h1>
      <p style={styles.sub}>Overview of all shared expenses</p>

      <div style={styles.cardRow}>
        <SummaryCard icon={<IndianRupee size={24} color="#cba6f7" />} label="Total Spent" value={fmt(totalSpent)} color="#cba6f7" />
        <SummaryCard icon={<TrendingUp size={24} color="#a6e3a1" />} label="Total Expenses" value={expenses.length} color="#a6e3a1" />
        <SummaryCard icon={<TrendingDown size={24} color="#f38ba8" />} label="Settlements Needed" value={simplified.length} color="#f38ba8" />
      </div>

      <div style={styles.twoCol}>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>💳 Balances</h2>
          {roommates.map((person) => {
            const bal = balances[person] || 0;
            const isPositive = bal >= 0;
            return (
              <div key={person} style={styles.balanceRow}>
                <span style={styles.personName}>{person}</span>
                <span style={{ ...styles.balanceAmount, color: isPositive ? "#a6e3a1" : "#f38ba8" }}>
                  {isPositive ? "gets back " : "owes "}{fmt(bal)}
                </span>
              </div>
            );
          })}
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}><Clock size={16} style={{ marginRight: "6px" }} />Recent Expenses</h2>
          {expenses.slice(-5).reverse().map((expense) => (
            <div key={expense.id} style={styles.recentRow}>
              <div>
                <div style={styles.recentDesc}>{expense.description}</div>
                <div style={styles.recentMeta}>Paid by {expense.paidBy} · {expense.date}</div>
              </div>
              <div style={styles.recentAmount}>{fmt(expense.amount)}</div>
            </div>
          ))}
          {expenses.length === 0 && (
            <p style={{ color: "#585b70", textAlign: "center", marginTop: "1rem" }}>
              No expenses yet.{" "}
              <button onClick={() => setActivePage("split")} style={styles.inlineBtn}>Add one!</button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ icon, label, value, color }) {
  return (
    <div style={styles.summaryCard}>
      {icon}
      <div style={{ marginTop: "0.5rem" }}>
        <div style={{ fontSize: "0.8rem", color: "#585b70" }}>{label}</div>
        <div style={{ fontSize: "1.6rem", fontWeight: "700", color }}>{value}</div>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: "2rem 3rem", color: "#cdd6f4" },
  heading: { fontSize: "1.8rem", fontWeight: "700", margin: 0, color: "#cba6f7" },
  sub: { color: "#585b70", margin: "0.3rem 0 2rem" },
  cardRow: { display: "flex", gap: "1.5rem", marginBottom: "2rem" },
  summaryCard: { flex: 1, background: "#181825", borderRadius: "12px", padding: "1.5rem", border: "1px solid #313244" },
  twoCol: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" },
  card: { background: "#181825", borderRadius: "12px", padding: "1.5rem", border: "1px solid #313244" },
  cardTitle: { fontSize: "1rem", fontWeight: "600", marginBottom: "1rem", color: "#cdd6f4" },
  balanceRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.6rem 0", borderBottom: "1px solid #313244" },
  personName: { fontWeight: "500" },
  balanceAmount: { fontSize: "0.9rem" },
  recentRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.7rem 0", borderBottom: "1px solid #1e1e2e" },
  recentDesc: { fontWeight: "500", fontSize: "0.95rem" },
  recentMeta: { fontSize: "0.78rem", color: "#585b70", marginTop: "2px" },
  recentAmount: { fontWeight: "700", color: "#a6e3a1" },
  inlineBtn: { background: "none", border: "none", color: "#cba6f7", cursor: "pointer", textDecoration: "underline", padding: 0 },
};