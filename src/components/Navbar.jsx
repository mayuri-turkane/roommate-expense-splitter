import { Home, List, PlusCircle, GitFork } from "lucide-react";

export default function Navbar({ activePage, setActivePage }) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "ledger", label: "Expense Ledger", icon: List },
    { id: "split", label: "Add Expense", icon: PlusCircle },
    { id: "debt", label: "Debt Simplifier", icon: GitFork },
  ];

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>💸 RoomieSplit</div>
      <div style={styles.links}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              style={{ ...styles.link, ...(isActive ? styles.activeLink : {}) }}
            >
              <Icon size={16} />
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "0 2rem", height: "60px", backgroundColor: "#1e1e2e",
    borderBottom: "1px solid #313244", position: "sticky", top: 0, zIndex: 100,
  },
  brand: { fontSize: "1.2rem", fontWeight: "700", color: "#cba6f7" },
  links: { display: "flex", gap: "0.5rem" },
  link: {
    display: "flex", alignItems: "center", gap: "0.4rem",
    padding: "0.5rem 1rem", background: "transparent", border: "none",
    borderRadius: "8px", color: "#cdd6f4", fontSize: "0.9rem", cursor: "pointer",
  },
  activeLink: { backgroundColor: "#313244", color: "#cba6f7", fontWeight: "600" },
};