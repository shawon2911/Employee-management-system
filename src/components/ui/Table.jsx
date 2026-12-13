export default function Table({
                                  columns = [],
                                  rows = [],
                                  rowKey = "id",
                                  emptyMessage = "No records found.",
                                  className = "",
                              }) {
    return (
        <div
            className={`overflow-x-auto rounded-xl border border-slate-200 bg-white ${className}`}
        >
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-50 dark:bg-slate-800/70 dark:text-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-600">
                <tr>
                    {columns.map((col) => (
                        <th key={col.key} className="whitespace-nowrap px-4 py-3 dark:divide-slate-800 dark:hover:bg-slate-800/40">
                            {col.label}
                        </th>
                    ))}
                </tr>
                </thead>

                <tbody className="divide-y divide-slate-200 bg-white">
                {rows.length === 0 ? (
                    <tr>
                        <td
                            colSpan={columns.length || 1}
                            className="px-4 py-8 text-center text-sm text-slate-500 dark:divide-slate-800 dark:hover:bg-slate-800/40"
                        >
                            {emptyMessage}
                        </td>
                    </tr>
                ) : (
                    rows.map((row, index) => (
                        <tr
                            key={row[rowKey] ?? index}
                            className="transition hover:bg-slate-50/80 dark:divide-slate-800 dark:hover:bg-slate-800/40"
                        >
                            {columns.map((col) => (
                                <td
                                    key={col.key}
                                    className="whitespace-nowrap px-4 py-3 text-slate-700"
                                >
                                    {typeof col.render === "function"
                                        ? col.render(row)
                                        : row[col.key]}
                                </td>
                            ))}
                        </tr>
                    ))
                )}
                </tbody>
            </table>
        </div>
    );
}