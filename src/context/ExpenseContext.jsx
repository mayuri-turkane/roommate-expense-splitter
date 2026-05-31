import { createContext, useContext, useState, useEffect } from "react";

const ExpenseContext = createContext();

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("rms-expenses");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: "1",
            description: "Grocery run",
            amount: 1200,
            paidBy: "Mayuri",
            category: "Groceries",
            date: "2025-05-01",
            splits: [
              { person: "Mayuri", amount: 300 },
              { person: "Priya", amount: 300 },
              { person: "Alfiya", amount: 300 },
              { person: "Snehal", amount: 300 },
            ],
          },
          {
            id: "2",
            description: "Internet bill",
            amount: 800,
            paidBy: "Priya",
            category: "Utilities",
            date: "2025-05-03",
            splits: [
              { person: "Mayuri", amount: 200 },
              { person: "Priya", amount: 200 },
              { person: "Alfiya", amount: 200 },
              { person: "Snehal", amount: 200 },
            ],
          },
          {
            id: "3",
            description: "Pizza night",
            amount: 600,
            paidBy: "Alfiya",
            category: "Food",
            date: "2025-05-05",
            splits: [
              { person: "Mayuri", amount: 200 },
              { person: "Priya", amount: 200 },
              { person: "Alfiya", amount: 200 },
            ],
          },
        ];
  });

  const [roommates, setRoommates] = useState(() => {
    const saved = localStorage.getItem("rms-roommates");
    return saved ? JSON.parse(saved) : ["Mayuri", "Priya", "Alfiya", "Snehal"];
  });

  useEffect(() => {
    localStorage.setItem("rms-expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem("rms-roommates", JSON.stringify(roommates));
  }, [roommates]);

  function addExpense(expense) {
    setExpenses((prev) => [
      ...prev,
      { ...expense, id: Date.now().toString() },
    ]);
  }

  function deleteExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  function addRoommate(name) {
    if (name && !roommates.includes(name)) {
      setRoommates((prev) => [...prev, name]);
    }
  }

  const value = {
    expenses,
    roommates,
    addExpense,
    deleteExpense,
    addRoommate,
  };

  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  return useContext(ExpenseContext);
} 