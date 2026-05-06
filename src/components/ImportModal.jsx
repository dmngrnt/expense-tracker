import { useState } from "react";

export default function ImportModal({ isOpen, onClose, onImport }) {
  const [file, setFile] = useState(null);

  if (!isOpen) return null;

  const handleImport = () => {
    if (!file) return alert("Select a CSV file");
    const reader = new FileReader();
    reader.onload = (e) => onImport(e.target.result);
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 bg-ink/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <h3 className="text-lg font-bold mb-2">Import Previous Month CSV</h3>
        <div className="bg-amber-50 border border-accent rounded-lg p-3 text-sm mb-4">
          The imported file’s <strong>closing balance</strong> will become the new month’s opening balance.
        </div>
        <input
          type="file"
          accept=".csv"
          onChange={(e) => setFile(e.target.files[0])}
          className="w-full mb-4 p-2 border rounded"
        />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
          <button onClick={handleImport} className="px-4 py-2 bg-accent text-ink rounded">Import & Start New Month</button>
        </div>
      </div>
    </div>
  );
}