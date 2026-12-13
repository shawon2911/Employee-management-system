import Link from "next/link";
import DashboardShell from "@/components/layouts/DashboardShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

import DashboardAnalytics from "@/components/dashboard/DashboardAnalytics";

const SUMMARY_CARDS = [
    {
        id: "total",
        label: "Total employees",
        value: 50,
        note: "Overall workforce records",
        iconBg: "bg-sky-100 text-sky-700 ring-sky-200/70",
        icon: (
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
        ),
    },
    {
        id: "active",
        label: "Active employees",
        value: 42,
        note: "Currently active on duty",
        iconBg: "bg-emerald-100 text-emerald-700 ring-emerald-200/70",
        icon: (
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
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
            </svg>
        ),
    },
    {
        id: "inactive",
        label: "Inactive employees",
        value: 8,
        note: "On leave or inactive status",
        iconBg: "bg-amber-100 text-amber-700 ring-amber-200/70",
        icon: (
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
                    d="M13 7a4 4 0 11-8 0 4 4 0 018 0zM9 14a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zM21 12h-6"
                />
            </svg>
        ),
    },
    {
        id: "departments",
        label: "Departments",
        value: 5,
        note: "Active company departments",
        iconBg: "bg-violet-100 text-violet-700 ring-violet-200/70",
        icon: (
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
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
            </svg>
        ),
    },
];


export default function DashboardPage() {



    return (
        <DashboardShell>
            <div className="space-y-6 ">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3.5">
                        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-800 ring-1 ring-inset ring-sky-200/80">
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
                                    d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"
                                />
                            </svg>
                        </div>

                        <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                                <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl">
                                    Dashboard <span className="text-sky-800 dark:text-sky-600">Overview</span>
                                </h2>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live Summary
            </span>
                            </div>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                Quick summary of employees and department distribution.
                            </p>
                        </div>
                    </div>


                    <div className="flex flex-wrap gap-2.5">
                        <Link href="/employees">
                            <Button variant="outline" className="hover:shadow-md ">View Employees</Button>
                        </Link>
                        <Link href="/employees/create">
                            <Button variant="primary" className="bg-sky-800 hover:bg-sky-600 text-white">Add Employee</Button>
                        </Link>
                    </div>
                </div>

                {/*<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">*/}
                {/*    {SUMMARY_CARDS.map((item) => (*/}
                {/*        <Card key={item.id} className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">*/}
                {/*            <div className="flex items-start justify-between gap-3">*/}
                {/*                <div>*/}
                {/*                    <p className="text-sm font-medium text-slate-500">{item.label}</p>*/}
                {/*                    <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">*/}
                {/*                        {item.value}*/}
                {/*                    </p>*/}
                {/*                </div>*/}

                {/*                /!* রঙিন আইকন ও ব্যাকগ্রাউন্ড ব্যাজ *!/*/}
                {/*                <div*/}
                {/*                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ${item.iconBg}`}*/}
                {/*                >*/}
                {/*                    {item.icon}*/}
                {/*                </div>*/}
                {/*            </div>*/}

                {/*            <p className="mt-3 text-xs text-slate-500">{item.note}</p>*/}
                {/*        </Card>*/}
                {/*    ))}*/}
                {/*</div>*/}

                <DashboardAnalytics />

            </div>
        </DashboardShell>
    );
}