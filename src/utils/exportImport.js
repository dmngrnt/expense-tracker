export const exportToCSV = (monthData, rows) => {
  const { reportMonth, currency, openingBalance } = monthData;
  const { closingBalance } = rows.length
    ? computeRunningBalance(rows, openingBalance)
    : { closingBalance: openingBalance };

  let csv = `Expense & Receivable Report,${reportMonth}\n`;
  csv += `Opening Balance,${openingBalance}\n`;
  csv += `Closing Balance,${closingBalance.toFixed(2)}\n`;
  csv += `Currency,${currency}\n\n`;
  csv += `DATE,PURPOSE,RECEIVABLE,EXPENSE,CATEGORY,REMAINING_BALANCE\n`;

  rows.forEach((row) => {
    csv += `${row.date},"${row.purpose}",${row.receivable || ""},${row.expense || ""},${row.category},${row.rem.toFixed(2)}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `expense_report_${reportMonth}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
};

export const parseCSVtoMonth = (csvText) => {
  const lines = csvText.split("\n").map((l) => l.trim()).filter(Boolean);
  let closingBalance = null;
  let currency = "GH₵";
  let reportMonth = "";

  for (const line of lines) {
    if (line.startsWith("Closing Balance,")) {
      closingBalance = parseFloat(line.split(",")[1]);
    } else if (line.startsWith("Currency,")) {
      currency = line.split(",")[1];
    } else if (line.startsWith("Expense & Receivable Report,")) {
      reportMonth = line.split(",")[1];
    }
  }
  return { closingBalance, currency, reportMonth };
};