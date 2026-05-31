import { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";
import { Trash2, Filter } from "lucide-react";

export default function ExpenseLedger() {
  const { expenses, roommates, deleteExpense } = useExpenses();
  const [filterPerson, setFilterPerson] = useState("All");
  const [filterCategory, setFilterCategory] = useState("All");

  const categories = ["All", ...new Set(expenses.map((e) => e.category))];
  const people = ["All", ...roommates];

  const filtered = expenses.filter((e) => {
    const personMatch = filterPerson === "All" || e.paidBy === filterPerson || e.splits.some((s) => s.person === filterPerson);
    const catMatch = filterCategory === "All" || e.category === filterCategory;
    return personMatch && catMatch;
  });

  const fmt = (n) => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Expense Ledger</h1>
      <p style={styles.sub}>All shared expenses · {filtered.length} records</p>

      <div style={styles.filterBar}>
        <Filter size={16} color="#585b70" />
        <label style={styles.label}>Person:</label>
        <select style={styles.select} value={filterPerson} onChange={(e) => setFilterPerson(e.target.value)}>
          {people.map((p) => <option key={p}>{p}</option>)}
        </select>
        <label style={styles.label}>Category:</label>
        <select style={styles.select} value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.thead}>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Description</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Paid By</th>
              <th style={styles.th}>Split Among</th>
              <th style={styles.th}>Amount</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((expense) => (
              <tr key={expense.id} style={styles.row}>
                <td style={styles.td}>{expense.date}</td>
                <td style={styles.td}>{expense.description}</td>
                <td style={styles.td}><span style={styles.badge}>{expense.category}</span></td>
                <td style={styles.td}>{expense.paidBy}</td>
                <td style={styles.td}>{expense.splits.map((s) => s.person).join(", ")}</td>
                <td style={{ ...styles.td, color: "#a6e3a1", fontWeight: "700" }}>{fmt(expense.amount)}</td>
                <td style={styles.td}>
                  <button onClick={() => { if (window.confirm("Delete this expense?")) deleteExpense(expense.id); }} style={styles.deleteBtn}>
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div style={styles.empty}>No expenses match the selected filters.</div>}
      </div>
    </div>
  );
}

const styles = {
  page: { padding: "2rem 3rem", color: "#cdd6f4" },
  heading: { fontSize: "1.8rem", fontWeight: "700", margin: 0, color: "#cba6f7" },
  sub: { color: "#585b70", margin: "0.3rem 0 2rem" },
  filterBar: { display: "flex", alignItems: "center", gap: "1rem", background: "#181825", padding: "1rem 1.5rem", borderRadius: "10px", marginBottom: "1.5rem", border: "1px solid #313244" },
  label: { fontSize: "0.85rem", color: "#a6adc8" },
  select: { background: "#1e1e2e", border: "1px solid #313244", color: "#cdd6f4", borderRadius: "6px", padding: "0.4rem 0.8rem", fontSize: "0.9rem", cursor: "pointer" },
  tableWrapper: { background: "#181825", borderRadius: "12px", border: "1px solid #313244", overflow: "hidden" },
  table: { width: "100%", borderCollapse: "collapse" },
  thead: { background: "#1e1e2e" },
  th: { padding: "0.9rem 1rem", textAlign: "left", fontSize: "0.78rem", color: "#585b70", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px", borderBottom: "1px solid #313244" },
  row: { borderBottom: "1px solid #1e1e2e" },
  td: { padding: "0.85rem 1rem", fontSize: "0.9rem" },
  badge: { background: "#313244", borderRadius: "20px", padding: "0.2rem 0.7rem", fontSize: "0.78rem", color: "#cba6f7" },
  deleteBtn: { background: "transparent", border: "none", color: "#585b70", cursor: "pointer", padding: "4px", borderRadius: "4px", display: "flex", alignItems: "center" },
  empty: { padding: "3rem", textAlign: "center", color: "#585b70" },
};