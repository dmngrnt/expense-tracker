import { useEffect, useState } from "react";
import { collection, doc, setDoc, deleteDoc, onSnapshot } from "firebase/firestore";
import { db, initAuth } from "./firebase";
import { computeRunningBalance, formatMoney } from "./utils/calculations";
import { exportToCSV, parseCSVtoMonth } from "./utils/exportImport";
import { printPDF } from "./utils/printPDF";
import { useNavigate } from "react-router-dom";
import MonthBar from "./components/MonthBar";
import BalanceCards from "./components/BalanceCards";
import EntryForm from "./components/EntryForm";
import TransactionsTable from "./components/TransactionsTable";
import EditModal from "./components/EditModal";
import NewMonthModal from "./components/NewMonthModal";
import ImportModal from "./components/ImportModal";

function ExpenseTracker() {   // ✅ renamed from App to ExpenseTracker
  const navigate = useNavigate();

  const [userId, setUserId] = useState(null);
  const [months, setMonths] = useState([]);
  const [activeMonthId, setActiveMonthId] = useState(null);
  const [activeMonthData, setActiveMonthData] = useState(null);
  const [editEntry, setEditEntry] = useState(null);
  const [showNewMonth, setShowNewMonth] = useState(false);
  const [showImport, setShowImport] = useState(false);

  const opening = activeMonthData?.openingBalance || 0;
  const entries = activeMonthData?.entries || [];
  const { rows, totalExpenses, closingBalance } = computeRunningBalance(entries, opening);
  const rowsWithPrev = rows.map((r, i) => ({
    ...r,
    prevBalance: i === 0 ? opening : rows[i - 1].rem,
  }));

  useEffect(() => {
    initAuth().then((user) => setUserId(user.uid));
  }, []);

  useEffect(() => {
    if (!userId) return;
    const unsubscribe = onSnapshot(collection(db, "months"), (snapshot) => {
      const userMonths = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((m) => m.userId === userId)
        .sort((a, b) => (a.reportMonth > b.reportMonth ? 1 : -1));
      setMonths(userMonths);
      if (userMonths.length && !activeMonthId) setActiveMonthId(userMonths[0].id);
    });
    return () => unsubscribe();
  }, [userId, activeMonthId]);

  useEffect(() => {
    if (!activeMonthId) return;
    const unsub = onSnapshot(doc(db, "months", activeMonthId), (snap) => {
      if (snap.exists()) setActiveMonthData(snap.data());
    });
    return () => unsub();
  }, [activeMonthId]);

  const saveMonth = async (id, data) => {
    await setDoc(doc(db, "months", id), { ...data, userId }, { merge: true });
  };

  const handleAddEntry = async (newEntry) => {
    const updatedEntries = [...entries, newEntry];
    await saveMonth(activeMonthId, { ...activeMonthData, entries: updatedEntries });
  };

  const handleEditEntry = async (updated) => {
    const updatedEntries = entries.map((e) => (e.id === updated.id ? updated : e));
    await saveMonth(activeMonthId, { ...activeMonthData, entries: updatedEntries });
    setEditEntry(null);
  };

  const handleDeleteEntry = async (id) => {
    if (!confirm("Delete this entry?")) return;
    const updatedEntries = entries.filter((e) => e.id !== id);
    await saveMonth(activeMonthId, { ...activeMonthData, entries: updatedEntries });
  };

  const handleUpdateOpening = async () => {
    const val = prompt("Set opening balance:", opening);
    if (val !== null && !isNaN(parseFloat(val))) {
      await saveMonth(activeMonthId, { ...activeMonthData, openingBalance: parseFloat(val) });
    }
  };

  const handleNewMonth = async (nextMonth) => {
    if (months.some((m) => m.reportMonth === nextMonth)) {
      alert("Month already exists");
      return;
    }
    const newId = `${userId}_${nextMonth}`;
    const newMonth = {
      id: newId,
      userId,
      reportMonth: nextMonth,
      currency: activeMonthData?.currency || "GH₵",
      openingBalance: closingBalance,
      entries: [],
    };
    await setDoc(doc(db, "months", newId), newMonth);
    setActiveMonthId(newId);
    setShowNewMonth(false);
  };

  const handleDeleteMonth = async (id) => {
    if (!confirm("Delete this month permanently?")) return;
    await deleteDoc(doc(db, "months", id));
    if (activeMonthId === id) {
      const remaining = months.filter((m) => m.id !== id);
      if (remaining.length) setActiveMonthId(remaining[0].id);
    }
  };

  const handleExport = () => {
    if (activeMonthData) exportToCSV(activeMonthData, rowsWithPrev);
  };

  const handleImport = async (csvText) => {
    const { closingBalance, currency, reportMonth } = parseCSVtoMonth(csvText);
    if (isNaN(closingBalance)) return alert("Invalid CSV format");
    if (months.some((m) => m.reportMonth === reportMonth)) return alert("Month already exists");
    const newId = `${userId}_${reportMonth}`;
    const newMonth = { userId, reportMonth, currency, openingBalance: closingBalance, entries: [] };
    await setDoc(doc(db, "months", newId), newMonth);
    setActiveMonthId(newId);
    setShowImport(false);
    alert("Imported successfully");
  };

  const handlePrint = () => {
    if (!activeMonthData) return;
    printPDF(activeMonthData, rowsWithPrev, closingBalance, formatMoney);
  };

  if (!userId) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto p-5 pb-12">
      {/* Header */}
      <div className="flex justify-between items-center pb-4 mb-4 border-b-2 border-ink">
        <div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/")} className="btn btn-ghost">
              ← Dashboard
            </button>
            <h1 className="text-xl font-bold tracking-tight">Expense & Receivable Tracker</h1>
          </div>
          <p className="text-xs font-mono text-ink-muted mt-1">
            {activeMonthData?.reportMonth
              ? new Date(activeMonthData.reportMonth).toLocaleString("default", { month: "long", year: "numeric" })
              : "Monthly Report"}
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowImport(true)} className="btn btn-ghost">⬆ Import CSV</button>
          <button onClick={handleExport} className="btn btn-gold">⬇ Export CSV</button>
          <button onClick={handlePrint} className="btn btn-green">🖨 Print / PDF</button>
        </div>
      </div>

      <MonthBar
        months={months}
        activeId={activeMonthId}
        onSwitch={setActiveMonthId}
        onDelete={handleDeleteMonth}
        onNew={() => setShowNewMonth(true)}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mb-5">
        <div className="card">
          <label className="text-[10px] font-bold uppercase tracking-wider text-ink-muted block mb-1">Report Month & Year</label>
          <input
            type="month"
            value={activeMonthData?.reportMonth || ""}
            onChange={(e) => { if (activeMonthData) saveMonth(activeMonthId, { ...activeMonthData, reportMonth: e.target.value }); }}
            className="w-full font-semibold outline-none bg-transparent"
          />
        </div>
        <div className="card">
          <label className="text-[10px] font-bold uppercase tracking-wider text-ink-muted block mb-1">Currency</label>
          <input
            value={activeMonthData?.currency || "GH₵"}
            onChange={(e) => { if (activeMonthData) saveMonth(activeMonthId, { ...activeMonthData, currency: e.target.value }); }}
            className="w-full font-semibold outline-none bg-transparent"
          />
        </div>
      </div>

      {activeMonthData && (
        <BalanceCards
          openingBalance={opening}
          totalExpenses={totalExpenses}
          closingBalance={closingBalance}
          currency={activeMonthData.currency}
          onEditOpening={handleUpdateOpening}
        />
      )}

      {activeMonthData && <EntryForm onAdd={handleAddEntry} />}

      {activeMonthData && (
        <TransactionsTable
          rows={rowsWithPrev}
          currency={activeMonthData.currency}
          onEdit={setEditEntry}
          onDelete={handleDeleteEntry}
        />
      )}

      <EditModal entry={editEntry} isOpen={!!editEntry} onClose={() => setEditEntry(null)} onSave={handleEditEntry} />
      <NewMonthModal isOpen={showNewMonth} onClose={() => setShowNewMonth(false)} currentClosing={closingBalance} currentCurrency={activeMonthData?.currency || "GH₵"} onConfirm={handleNewMonth} />
      <ImportModal isOpen={showImport} onClose={() => setShowImport(false)} onImport={handleImport} />
    </div>
  );
}

export default ExpenseTracker;   // ✅ export the renamed component