export default function TextField({
                                      label,
                                      name,
                                      type = "text",
                                      value,
                                      onChange,
                                      placeholder = "",
                                      error = "",
                                      required = false,
                                      multiline = false,
                                      rows = 3,
                                      className = "",
                                  }) {
    const inputStyles = `w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
        error
            ? "border-red-500 focus:border-red-500 focus:ring-red-200"
            : "border-slate-300 focus:border-slate-700 focus:ring-slate-200"
    }`;

    return (
        <div className={`space-y-1.5 ${className}`}>
            {label && (
                <label
                    htmlFor={name}
                    className="block text-sm font-medium text-slate-700"
                >
                    {label}
                    {required && <span className="ml-1 text-red-500">*</span>}
                </label>
            )}

            {multiline ? (
                <textarea
                    id={name}
                    name={name}
                    rows={rows}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={inputStyles}
                />
            ) : (
                <input
                    id={name}
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={inputStyles}
                />
            )}

            {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
    );
}