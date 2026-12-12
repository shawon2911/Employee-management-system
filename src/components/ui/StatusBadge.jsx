export default function StatusBadge({ status = "active", className = "" }) {
    const normalized = String(status).toLowerCase();
    const isActive = normalized === "active";

    return (
        <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                isActive
                    ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20"
                    : "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-500/20"
            } ${className}`}
        >
      <span
          className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
              isActive ? "bg-emerald-500" : "bg-slate-400"
          }`}
      />
            {isActive ? "Active" : "Inactive"}
    </span>
    );
}