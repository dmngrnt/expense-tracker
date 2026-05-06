import { useState } from "react";

export default function EntryForm({ onAdd }) {
  const [form, setForm] = useState({
    date: "",
    purpose: "",
    receivable: "",
    expense: "",
    category: "A",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const purpose = form.purpose.trim().toUpperCase();
    const receivable = parseFloat(form.receivable) || 0;
    const expense = parseFloat(form.expense) || 0;
    if (!purpose) return alert("Please enter a source / purpose.");
    if (!receivable && !expense) return alert("Enter a receivable or expense amount.");
    onAdd({
      id: Date.now().toString(),
      date: form.date,
      purpose,
      receivable,
      expense,
      category: form.category,
    });
    setForm({ date: "", purpose: "", receivable: "", expense: "", category: "A" });
  };

  return (
    <div className="card mb-5">
      <h3 className="text-[10px] font-bold uppercase tracking-wider text-ink-muted mb-3">
        Add New Entry
      </h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-6 gap-2 items-end">
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold uppercase">Date</label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="form-input"
            required
          />
        </div>
        <div className="md:col-span-2 flex flex-col gap-1">
          <label className="text-[10px] font-bold uppercase">Source / Purpose</label>
          <input
            type="text"
            value={form.purpose}
            onChange={(e) => setForm({ ...form, purpose: e.target.value })}
            className="form-input"
            placeholder="e.g. ALLOWANCE FOR MR JOHN DOE"
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold uppercase">Receivable (+)</label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={form.receivable}
            onChange={(e) => setForm({ ...form, receivable: e.target.value })}
            className="form-input"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold uppercase">Expense (−)</label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={form.expense}
            onChange={(e) => setForm({ ...form, expense: e.target.value })}
            className="form-input"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold uppercase">Category</label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="form-input"
          >
            <option value="A">A – Allowance</option>
            <option value="F">F – Fuel</option>
            <option value="M">M – Misc</option>
            <option value="T">T – Transport</option>
            <option value="MED">MED – Medical/Lease</option>
            <option value="HT">HT – Housing/Rent</option>
            <option value="OTHER">Other</option>
          </select>
        </div>
        <button type="submit" className="btn-dark btn">Add</button>
      </form>
    </div>
  );
}