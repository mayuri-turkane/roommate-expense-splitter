import { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";
import { PlusCircle, Plus } from "lucide-react";

const CATEGORIES = ["Groceries", "Utilities", "Food", "Rent", "Transport", "Entertainment", "Other"];

export default function SplitEngine({ setActivePage }) {
  const { roommates, addExpense, addRoommate } = useExpenses();
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState(roommates[0] || "");
  const [category, setCategory] = useState("Groceries");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [splitType, setSplitType] = useState("equal");
  const [selectedPeople, setSelectedPeople] = useState(
    roommates.reduce((acc, r) => ({ ...acc, [r]: true }), {})
  );
  const [exactAmounts, setExactAmounts] = useState(
    roommates.reduce((acc, r) => ({ ...acc, [r]: "" }), {})
  );
  const [newRoommate, setNewRoommate] = useState("");

  function togglePerson(name) {
    setSelectedPeople((prev) => ({ ...prev, [name]: !prev[name] }));
  }

  function calculateSplits() {
    const included = roommates.filter((r) => selectedPeople[r]);
    if (included.length === 0) return [];
    if (splitType === "equal") {
      const share = parseFloat(amount) / included.length;
      return included.map((person) => ({
        person,
        amount: Math.round(share * 100) / 100,
      }));
    } else {
      return included.map((person) => ({
        person,
        amount: parseFloat(exactAmounts[person]) || 0,
      }));
    }
  }

  function handleSubmit() {
    if (!description.trim()) return alert("Please add a description.");
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0)
      return alert("Please enter a valid amount.");
    const splits = calculateSplits();
    if (splits.length === 0) return alert("Please select at least one person.");
    if (splitType === "exact") {
      const totalSplit = splits.reduce((s, sp) => s + sp.amount, 0);
      if (Math.abs(totalSplit - parseFloat(amount)) > 0.01)
        return alert("Split amounts must equal total amount.");
    }
    addExpense({ description, amount: parseFloat(amount), paidBy, category, date, splits });
    setDescription("");
    setAmount("");
    alert("Expense added!");
    setActivePage("ledger");
  }

  const included = roommates.filter((r) => selectedPeople[r]);
  const equalShare =
    included.length > 0 && amount
      ? (parseFloat(amount) / included.length).toFixed(2)
      : "0";

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Add Expense</h1>
      <p style={styles.sub}>Enter the details and choose how to split</p>

      <div style={styles.form}>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Description</label>
            <input
              style={styles.input}
              placeholder="e.g. Grocery run"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Total Amount (Rs.)</label>
            <input
              style={styles.input}
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        </div>

        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Paid By</label>
            <select
              style={styles.select}
              value={paidBy}
              onChange={(e) => setPaidBy(e.target.value)}
            >
              {roommates.map((r) => <option key={r}>{r}</option>)}
            </select>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Category</label>
            <select
              style={styles.select}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Date</label>
            <input
              style={styles.input}
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        <div style={{ marginTop: "1.5rem" }}>
          <label style={styles.label}>Split Type</label>
          <div style={styles.toggleRow}>
            <button
              style={{ ...styles.toggleBtn, ...(splitType === "equal" ? styles.toggleActive : {}) }}
              onClick={() => setSplitType("equal")}
            >
              Split Equally
            </button>
            <button
              style={{ ...styles.toggleBtn, ...(splitType === "exact" ? styles.toggleActive : {}) }}
              onClick={() => setSplitType("exact")}
            >
              Exact Amounts
            </button>
          </div>
        </div>

        <div style={{ marginTop: "1.5rem" }}>
          <label style={styles.label}>Split Among</label>
          <div style={styles.peopleGrid}>
            {roommates.map((person) => (
              <label key={person} style={styles.personCheck}>
                <input
                  type="checkbox"
                  checked={!!selectedPeople[person]}
                  onChange={() => togglePerson(person)}
                />
                <span style={{ marginLeft: "0.4rem" }}>{person}</span>
                {splitType === "equal" && selectedPeople[person] && (
                  <span style={styles.shareLabel}>Rs.{equalShare}</span>
                )}
                {splitType === "exact" && selectedPeople[person] && (
                  <input
                    type="number"
                    placeholder="0"
                    style={styles.exactInput}
                    value={exactAmounts[person]}
                    onChange={(e) =>
                      setExactAmounts((prev) => ({
                        ...prev,
                        [person]: e.target.value,
                      }))
                    }
                  />
                )}
              </label>
            ))}
          </div>
        </div>

        <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.5rem" }}>
          <input
            style={{ ...styles.input, flex: 1 }}
            placeholder="Add a new roommate..."
            value={newRoommate}
            onChange={(e) => setNewRoommate(e.target.value)}
          />
          <button
            style={styles.addBtn}
            onClick={() => {
              if (newRoommate.trim()) {
                addRoommate(newRoommate.trim());
                setSelectedPeople((prev) => ({
                  ...prev,
                  [newRoommate.trim()]: true,
                }));
                setNewRoommate("");
              }
            }}
          >
            <Plus size={16} />
            Add Roommate
          </button>
        </div>

        <button style={styles.submitBtn} onClick={handleSubmit}>
          <PlusCircle size={18} />
          Add Expense
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: "2rem 3rem", color: "#cdd6f4" },
  heading: { fontSize: "1.8rem", fontWeight: "700", margin: 0, color: "#cba6f7" },
  sub: { color: "#585b70", margin: "0.3rem 0 2rem" },
  form: {
    background: "#181825",
    borderRadius: "14px",
    padding: "2rem",
    border: "1px solid #313244",
    maxWidth: "900px",
  },
  row: { display: "flex", gap: "1.5rem", marginBottom: "1rem" },
  field: { display: "flex", flexDirection: "column", flex: 1 },
  label: { fontSize: "0.82rem", color: "#a6adc8", marginBottom: "0.4rem", fontWeight: "600" },
  input: {
    background: "#1e1e2e",
    border: "1px solid #313244",
    color: "#cdd6f4",
    borderRadius: "8px",
    padding: "0.65rem 0.9rem",
    fontSize: "0.95rem",
    outline: "none",
  },
  select: {
    background: "#1e1e2e",
    border: "1px solid #313244",
    color: "#cdd6f4",
    borderRadius: "8px",
    padding: "0.65rem 0.9rem",
    fontSize: "0.95rem",
    cursor: "pointer",
  },
  toggleRow: { display: "flex", gap: "0.5rem", marginTop: "0.4rem" },
  toggleBtn: {
    padding: "0.5rem 1.2rem",
    background: "#1e1e2e",
    border: "1px solid #313244",
    color: "#a6adc8",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.9rem",
  },
  toggleActive: { background: "#313244", color: "#cba6f7", borderColor: "#cba6f7" },
  peopleGrid: { display: "flex", flexWrap: "wrap", gap: "0.8rem", marginTop: "0.5rem" },
  personCheck: {
    display: "flex",
    alignItems: "center",
    background: "#1e1e2e",
    padding: "0.5rem 0.8rem",
    borderRadius: "8px",
    cursor: "pointer",
    border: "1px solid #313244",
    fontSize: "0.9rem",
  },
  shareLabel: { marginLeft: "0.5rem", color: "#a6e3a1", fontSize: "0.82rem" },
  exactInput: {
    width: "70px",
    marginLeft: "0.5rem",
    background: "#313244",
    border: "none",
    color: "#cdd6f4",
    borderRadius: "4px",
    padding: "0.2rem 0.4rem",
  },
  addBtn: {
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
    padding: "0.6rem 1.2rem",
    background: "#313244",
    border: "1px solid #45475a",
    color: "#cdd6f4",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.9rem",
  },
  submitBtn: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    marginTop: "2rem",
    padding: "0.8rem 2rem",
    background: "#cba6f7",
    border: "none",
    color: "#1e1e2e",
    borderRadius: "10px",
    fontSize: "1rem",
    fontWeight: "700",
    cursor: "pointer",
  },
};