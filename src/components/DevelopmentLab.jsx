import { useNavigate } from "react-router-dom";

export default function DevelopmentLab() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-paper p-5">
      <div className="max-w-3xl mx-auto">
        <button onClick={() => navigate("/")} className="btn btn-ghost mb-6">
          ← Back to Dashboard
        </button>
        <div className="card text-center py-12">
          <div className="text-6xl mb-4">🚧</div>
          <h2 className="text-2xl font-bold mb-2">Development Lab</h2>
          <p className="text-ink-muted">
            This is a placeholder for future mini apps.<br />
            New tools will appear here – stay tuned!
          </p>
        </div>
      </div>
    </div>
  );
}