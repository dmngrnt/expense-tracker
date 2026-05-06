import { formatMoney } from "../utils/calculations";

export default function BalanceCards({
  openingBalance,
  totalExpenses,
  closingBalance,
  currency,
  onEditOpening,
}) {
  return (
    <div className="grid grid-cols-3 gap-2.5 mb-5">
      <div className="card">
        <div className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
          Opening Balance
        </div>
        <div
          onClick={onEditOpening}
          className="font-mono text-base font-medium cursor-pointer underline decoration-dotted"
        >
          {formatMoney(openingBalance, currency)}
        </div>
      </div>
      <div className="card">
        <div className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
          Total Expenses
        </div>
        <div className="font-mono text-base font-medium text-danger">
          {formatMoney(totalExpenses, currency)}
        </div>
      </div>
      <div className="card-dark">
        <div className="text-[10px] font-bold uppercase tracking-wider text-white/50">
          Closing Balance
        </div>
        <div className="font-mono text-base font-medium text-accent">
          {formatMoney(closingBalance, currency)}
        </div>
      </div>
    </div>
  );
}