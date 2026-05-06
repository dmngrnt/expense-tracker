export const computeRunningBalance = (entries, openingBalance) => {
  let running = openingBalance;
  const rows = entries.map((entry) => {
    const delta = (entry.receivable || 0) - (entry.expense || 0);
    running += delta;
    return { ...entry, rem: running };
  });
  const totalExpenses = entries.reduce((sum, e) => sum + (e.expense || 0), 0);
  const totalReceivables = entries.reduce((sum, e) => sum + (e.receivable || 0), 0);
  const closingBalance = openingBalance + totalReceivables - totalExpenses;
  return { rows, totalExpenses, totalReceivables, closingBalance };
};

export const formatMoney = (amount, currency = "GH₵") => {
  return `${currency}${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};