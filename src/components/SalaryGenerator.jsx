import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatMoney } from "../utils/calculations";

export default function SalaryGenerator() {
  const navigate = useNavigate();
  const [grossSalary, setGrossSalary] = useState("");
  const [deductions, setDeductions] = useState({
    taxRate: 15,
    pensionRate: 5.5,
    otherDeductions: 0,
  });
  const [result, setResult] = useState(null);

  const calculateNetSalary = () => {
    const gross = parseFloat(grossSalary);
    if (isNaN(gross)) return;

    const tax = (gross * deductions.taxRate) / 100;
    const pension = (gross * deductions.pensionRate) / 100;
    const other = deductions.otherDeductions;
    const totalDeductions = tax + pension + other;
    const netSalary = gross - totalDeductions;

    setResult({
      gross,
      tax,
      pension,
      other,
      totalDeductions,
      netSalary,
    });
  };

  return (
    <div className="min-h-screen bg-paper p-5">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate("/")} className="btn btn-ghost">
            ← Back to Dashboard
          </button>
          <h1 className="text-2xl font-bold">Salary Generator</h1>
        </div>

        <div className="card mb-6">
          <h2 className="text-lg font-bold mb-4">Input Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-ink-muted mb-1">
                Gross Salary (monthly)
              </label>
              <input
                type="number"
                value={grossSalary}
                onChange={(e) => setGrossSalary(e.target.value)}
                className="form-input w-full"
                placeholder="e.g., 5000"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-ink-muted mb-1">
                  Tax Rate (%)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={deductions.taxRate}
                  onChange={(e) =>
                    setDeductions({ ...deductions, taxRate: parseFloat(e.target.value) || 0 })
                  }
                  className="form-input w-full"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-ink-muted mb-1">
                  Pension Rate (%)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={deductions.pensionRate}
                  onChange={(e) =>
                    setDeductions({ ...deductions, pensionRate: parseFloat(e.target.value) || 0 })
                  }
                  className="form-input w-full"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-ink-muted mb-1">
                Other Deductions (fixed amount)
              </label>
              <input
                type="number"
                value={deductions.otherDeductions}
                onChange={(e) =>
                  setDeductions({ ...deductions, otherDeductions: parseFloat(e.target.value) || 0 })
                }
                className="form-input w-full"
              />
            </div>

            <button onClick={calculateNetSalary} className="btn btn-dark w-full justify-center">
              Calculate Net Salary
            </button>
          </div>
        </div>

        {result && (
          <div className="card card-dark">
            <h3 className="text-white font-bold mb-3">Salary Breakdown</h3>
            <div className="space-y-2 text-white/80">
              <div className="flex justify-between">
                <span>Gross Salary:</span>
                <span className="font-mono">{formatMoney(result.gross, "GH₵")}</span>
              </div>
              <div className="flex justify-between">
                <span>Income Tax ({deductions.taxRate}%):</span>
                <span className="font-mono text-danger">{formatMoney(result.tax, "GH₵")}</span>
              </div>
              <div className="flex justify-between">
                <span>Pension ({deductions.pensionRate}%):</span>
                <span className="font-mono text-danger">{formatMoney(result.pension, "GH₵")}</span>
              </div>
              {result.other > 0 && (
                <div className="flex justify-between">
                  <span>Other Deductions:</span>
                  <span className="font-mono text-danger">{formatMoney(result.other, "GH₵")}</span>
                </div>
              )}
              <div className="border-t border-white/20 pt-2 mt-2">
                <div className="flex justify-between font-bold text-white">
                  <span>Net Salary:</span>
                  <span className="font-mono text-accent text-lg">
                    {formatMoney(result.netSalary, "GH₵")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Development placeholder note */}
        <div className="mt-6 text-center text-xs text-ink-muted">
          Future enhancements: tax brackets, 13th month, payroll summary, etc.
        </div>
      </div>
    </div>
  );
}