import { format } from "date-fns";

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function MonthBar({ months, activeId, onSwitch, onDelete, onNew }) {
  const getLabel = (reportMonth) => {
    if (!reportMonth) return "Unknown";
    const [year, month] = reportMonth.split("-");
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };

  return (
    <div className="flex items-center gap-2 mb-5 overflow-x-auto pb-1">
      {months.map((m) => (
        <button
          key={m.id}
          onClick={() => onSwitch(m.id)}
          className={`mtab ${activeId === m.id ? "mtab-active" : ""}`}
        >
          {getLabel(m.reportMonth)}
          <span
            onClick={(e) => {
              e.stopPropagation();
              onDelete(m.id);
            }}
            className="mtab-del"
          >
            ✕
          </span>
        </button>
      ))}
      <button
        onClick={onNew}
        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-semibold border-2 border-dashed border-accent text-accent-dark whitespace-nowrap hover:bg-white/50"
      >
        ＋ New Month
      </button>
    </div>
  );
}