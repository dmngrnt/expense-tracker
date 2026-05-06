export default function EditModal({ entry, isOpen, onClose, onSave }) {
  if (!isOpen || !entry) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    onSave({
      ...entry,
      date: form.get("date"),
      purpose: form.get("purpose").trim().toUpperCase(),
      receivable: parseFloat(form.get("receivable")) || 0,
      expense: parseFloat(form.get("expense")) || 0,
      category: form.get("category"),
    });
  };

  return (
    <div className="fixed inset-0 bg-ink/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <h3 className="text-lg font-bold mb-4">Edit Entry</h3>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="flex flex-col gap-1 col-span-2 md:col-span-1">
              <label className="text-xs font-bold uppercase">Date</label>
              <input name="date" type="date" defaultValue={entry.date} className="border p-2 rounded" required />
            </div>
            <div className="flex flex-col gap-1 col-span-2 md:col-span-1">
              <label className="text-xs font-bold uppercase">Category</label>
              <select name="category" defaultValue={entry.category} className="border p-2 rounded">
                <option value="A">A – Allowance</option>
                <option value="F">F – Fuel</option>
                <option value="M">M – Misc</option>
                <option value="T">T – Transport</option>
                <option value="MED">MED – Medical/Lease</option>
                <option value="HT">HT – Housing/Rent</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
            <div className="flex flex-col gap-1 col-span-2">
              <label className="text-xs font-bold uppercase">Source / Purpose</label>
              <input name="purpose" type="text" defaultValue={entry.purpose} className="border p-2 rounded" required />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold uppercase">Receivable (+)</label>
              <input name="receivable" type="number" step="0.01" min="0" defaultValue={entry.receivable} className="border p-2 rounded" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold uppercase">Expense (−)</label>
              <input name="expense" type="number" step="0.01" min="0" defaultValue={entry.expense} className="border p-2 rounded" />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-ink text-white rounded">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
}