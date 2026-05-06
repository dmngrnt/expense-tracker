import { useState } from "react";
import { format } from "date-fns";
import { formatMoney } from "../utils/calculations";

export default function NewMonthModal({ isOpen, onClose, currentClosing, currentCurrency, onConfirm }) {
  const [nextMonth, setNextMonth] = useState(() => {
    const now = new Date();
    return format(now, "yyyy-MM");
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-ink/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <h3 className="text-lg font-bold mb-4">＋ Start New Month</h3>
        <div className="bg-paper border border-border rounded-lg p-4 mb-4 text-sm">
          <div className="flex justify-between">
            <span className="text-ink-muted">Current month closing balance</span>
            <span className="font-mono font-semibold">{formatMoney(currentClosing, currentCurrency)}</span>
          </div>
          <div className="flex justify-between mt-2 font-bold text-success">
            <span>New month opening balance</span>
            <span>{formatMoney(currentClosing, currentCurrency)}</span>
          </div>
        </div>
        <div className="mb-4">
          <label className="text-xs font-bold uppercase block mb-1">New Month</label>
          <input
            type="month"
            value={nextMonth}
            onChange={(e) => setNextMonth(e.target.value)}
            className="w-full border border-border rounded-md p-2"
          />
        </div>
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
          <button onClick={() => onConfirm(nextMonth)} className="px-4 py-2 bg-blue-600 text-white rounded">Create New Month →</button>
        </div>
      </div>
    </div>
  );
}