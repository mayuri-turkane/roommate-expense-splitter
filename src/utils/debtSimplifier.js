export function calculateDebts(expenses) {
  const balance = {};

  expenses.forEach((expense) => {
    const { paidBy, amount, splits } = expense;
    balance[paidBy] = (balance[paidBy] || 0) + amount;
    splits.forEach((split) => {
      balance[split.person] = (balance[split.person] || 0) - split.amount;
    });
  });

  const rawDebts = [];
  expenses.forEach((expense) => {
    expense.splits.forEach((split) => {
      if (split.person !== expense.paidBy) {
        rawDebts.push({
          from: split.person,
          to: expense.paidBy,
          amount: split.amount,
        });
      }
    });
  });

  const creditors = [];
  const debtors = [];

  Object.entries(balance).forEach(([person, bal]) => {
    const rounded = Math.round(bal * 100) / 100;
    if (rounded > 0) creditors.push({ person, amount: rounded });
    if (rounded < 0) debtors.push({ person, amount: -rounded });
  });

  const simplified = [];
  const cred = creditors.map((c) => ({ ...c }));
  const debt = debtors.map((d) => ({ ...d }));

  cred.sort((a, b) => b.amount - a.amount);
  debt.sort((a, b) => b.amount - a.amount);

  let i = 0;
  let j = 0;

  while (i < cred.length && j < debt.length) {
    const creditor = cred[i];
    const debtor = debt[j];
    const settled = Math.min(creditor.amount, debtor.amount);

    simplified.push({
      from: debtor.person,
      to: creditor.person,
      amount: Math.round(settled * 100) / 100,
    });

    creditor.amount -= settled;
    debtor.amount -= settled;

    if (creditor.amount < 0.01) i++;
    if (debtor.amount < 0.01) j++;
  }

  return { rawDebts, simplified, balances: balance };
}