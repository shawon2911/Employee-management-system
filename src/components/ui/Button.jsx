export default function Button({
                                   children,
                                   type = "button",
                                   variant = "primary",
                                   disabled = false,
                                   onClick,
                                   className = "",
                               }) {
    const variants = {
        primary:
            "bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-900",
        secondary:
            "bg-slate-100 text-slate-800 hover:bg-slate-200 focus:ring-slate-400",
        outline:
            "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus:ring-slate-300",
        danger:
            "bg-red-600 text-white hover:bg-red-700 focus:ring-red-600",
    };

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 ${
                variants[variant] || variants.primary
            } ${className}`}
        >
            {children}
        </button>
    );
}