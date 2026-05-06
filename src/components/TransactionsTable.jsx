import { formatMoney } from "../utils/calculations";

const categoryToBadge = {
  A: "badge-A",
  F: "badge-F",
  M: "badge-M",
  T: "badge-T",
  MED: "badge-MED",
  HT: "badge-HT",
  OTHER: "badge-OTHER",
};

export default function TransactionsTable({ rows, currency, onEdit, onDelete }) {
  if (!rows.length) {
    return (
      <div className="card overflow-hidden">
        <div className="px-4 py-3 border-b border-border flex justify-between items-center">
          <h3 className="text-sm font-bold">Transactions</h3>
          <span className="font-mono text-xs text-ink-muted">0 records</span>
        </div>
        <div className="text-center py-12 text-ink-muted">No entries yet.</div>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden p-0">
      <div className="px-4 py-3 border-b border-border flex justify-between items-center">
        <h3 className="text-sm font-bold">Transactions</h3>
        <span className="font-mono text-xs text-ink-muted">{rows.length} records</span>
      </div>
      <div className="overflow-x-auto">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Account Balance</th>
              <th>Receivables</th>
              <th>Expenses</th>
              <th>Source / Purpose</th>
              <th>Remaining Balance</th>
              <th>Cat.</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="font-mono">{row.date || ""}</td>
                <td className="font-mono">{formatMoney(row.prevBalance, currency)}</td>
                <td className="font-mono text-success">
                  {row.receivable ? formatMoney(row.receivable, currency) : ""}
                </td>
                <td className="font-mono text-danger">
                  {row.expense ? formatMoney(row.expense, currency) : ""}
                </td>
                <td className="max-w-[200px] truncate">{row.purpose}</td>
                <td className="font-mono">{formatMoney(row.rem, currency)}</td>
                <td>
                  <span className={`badge ${categoryToBadge[row.category] || "badge-OTHER"}`}>
                    {row.category}
                  </span>
                </td>
                <td>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => onEdit(row)}
                      className="px-2 py-1 text-xs border border-border rounded hover:bg-ink hover:text-white transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(row.id)}
                      className="px-2 py-1 text-xs border border-danger/30 text-danger rounded hover:bg-danger hover:text-white transition"
                    >
                      ✕
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}