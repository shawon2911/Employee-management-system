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
                className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-slate-200 bg-white transition-transform duration-200 lg:static lg:translate-x-0 ${
                    isOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
                    <Link
                        href="/dashboard"
                        onClick={onClose}
                        className="text-lg font-bold tracking-tight text-slate-900"
                    >
                        HR Desk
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
                                        ? "bg-sky-800 text-white"
                                        : "text-slate-700 hover:bg-slate-100"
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