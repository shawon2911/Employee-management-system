"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Employees", href: "/employees" },
    { label: "Add Employee", href: "/employees/create" },
    { label: "My Profile", href: "/profile" },
];

export default function Sidebar({ isOpen, onClose }) {
    const pathname = usePathname();

    return (
        <>
            {isOpen && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
                    aria-hidden="true"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:translate-x-0 ${
                    isOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >

            <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
                    <Link
                        href="/dashboard"
                        onClick={onClose}
                        className="group flex items-center gap-3 focus:outline-none"
                    >
                        {/* ব্র্যান্ড আইকন ব্যাজ */}
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-800 text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                            <svg
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                                />
                            </svg>
                        </div>

                        {/* টাইটেল ও সাবটাইটেল */}
                        <div className="flex flex-col">
        <span className="text-lg font-extrabold leading-none tracking-tight text-slate-800 dark:text-white">
            HR <span className="text-sky-800 dark:text-sky-500">Desk</span>
        </span>
                            <span className="mt-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
            People Portal
        </span>
                        </div>
                    </Link>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
                        aria-label="Close sidebar"
                    >
                        ✕
                    </button>
                </div>

                <nav className="space-y-1 p-3">
                    {NAV_ITEMS.map((item) => {
                        const isActive =
                            item.href === "/employees"
                                ? pathname === "/employees"
                                : pathname === item.href || pathname.startsWith(`${item.href}/`);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={onClose}
                                className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                                    isActive
                                        ? "bg-sky-800 text-white dark:bg-sky-600 dark:text-white"
                                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                                }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </aside>
        </>
    );
}