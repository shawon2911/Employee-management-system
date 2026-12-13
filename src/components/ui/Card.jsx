export default function Card({ title, subtitle, children, className = "" }) {
    return (
        <div
            className={`rounded-xl border border-slate-200 cursor-pointer hover:shadow-xl bg-white dark:bg-slate-200 dark:border-slate-800 p-5 shadow-xs ${className}`}
        >
            {(title || subtitle) && (
                <div className="mb-4">
                    {title && (
                        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
                    )}
                    {subtitle && (
                        <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
                    )}
                </div>
            )}
            {children}
        </div>
    );
}