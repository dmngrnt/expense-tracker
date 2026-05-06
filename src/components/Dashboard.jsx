import { useNavigate } from "react-router-dom";
import { logoutUser } from "../firebase";

const apps = [
  {
    id: "expense-tracker",
    title: "Expense & Receivable Tracker",
    description: "Track monthly expenses, receivables, and generate PDF reports",
    icon: "📊",
    path: "/expense-tracker",
    color: "accent",
  },
  {
    id: "salary-generator",
    title: "Salary Generator",
    description: "Calculate net salary after taxes, pension, and deductions",
    icon: "💰",
    path: "/salary-generator",
    color: "success",
  },
  {
    id: "development",
    title: "Development Lab",
    description: "Placeholder for future mini apps and experiments",
    icon: "🚀",
    path: "/development",
    color: "ink-soft",
  },
];

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutUser();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-paper p-5">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center pb-4 mb-6 border-b-2 border-ink">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-sm text-ink-muted">Select an app to get started</p>
          </div>
          <button onClick={handleLogout} className="btn btn-ghost">
            Sign Out
          </button>
        </div>

        {/* App Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {apps.map((app) => (
            <div
              key={app.id}
              onClick={() => navigate(app.path)}
              className="card cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <div className="text-4xl mb-3">{app.icon}</div>
              <h2 className="text-lg font-bold text-ink">{app.title}</h2>
              <p className="text-sm text-ink-muted mt-1">{app.description}</p>
              <div className="mt-4 text-accent-dark text-sm font-semibold">
                Launch →
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}