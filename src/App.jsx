import { useState } from "react";
import { ExpenseProvider } from "./context/ExpenseContext";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import ExpenseLedger from "./components/ExpenseLedger";
import SplitEngine from "./components/SplitEngine";
import DebtSimplifier from "./components/DebtSimplifier";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  function renderPage() {
    switch (activePage) {
      case "dashboard":
        return <Dashboard setActivePage={setActivePage} />;
      case "ledger":
        return <ExpenseLedger />;
      case "split":
        return <SplitEngine setActivePage={setActivePage} />;
      case "debt":
        return <DebtSimplifier />;
      default:
        return <Dashboard setActivePage={setActivePage} />;
    }
  }

  return (
    <ExpenseProvider>
      <div style={{ minHeight: "100vh", background: "#1e1e2e" }}>
        <Navbar activePage={activePage} setActivePage={setActivePage} />
        <main>{renderPage()}</main>
      </div>
    </ExpenseProvider>
  );
}

export default App;