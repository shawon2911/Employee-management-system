"use client";

import { useEffect, useMemo, useState } from "react";
import Card from "@/components/ui/Card";
import EmployeeCharts from "@/components/dashboard/EmployeeCharts";
import { fetchAndSyncEmployees } from "@/lib/employees";

export default function DashboardAnalytics() {
    const [employees, setEmployees] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let active = true;

        async function loadEmployees() {
            try {
                const data = await fetchAndSyncEmployees();
                if (active) {
                    setEmployees(data);
                }
            } catch (err) {
                console.error("Dashboard load error:", err);
            } finally {
                if (active) {
                    setIsLoading(false);
                }
            }
        }

        loadEmployees();

        return () => {
            active = false;
        };
    }, []);

    // সামারি কার্ডের সংখ্যাগুলো ডায়নামিকভাবে হিসাব করা হচ্ছে
    const summaryCards = useMemo(() => {
        const total = employees.length;
        const activeCount = employees.filter(
            (e) => e.status?.toLowerCase() === "active"
        ).length;
        const inactiveCount = total - activeCount;
        const departmentCount = new Set(
            employees.map((e) => e.department).filter(Boolean)
        ).size;

        return [
            {
                id: "total",
                label: "Total employees",
                value: total,
                note: "Overall workforce records",
                iconBg: "bg-sky-100 text-sky-700 ring-sky-200/70",
                icon: (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                ),
            },
            {
                id: "active",
                label: "Active employees",
                value: activeCount,
                note: "Currently active on duty",
                iconBg: "bg-emerald-100 text-emerald-700 ring-emerald-200/70",
                icon: (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                ),
            },
            {
                id: "inactive",
                label: "Inactive employees",
                value: inactiveCount,
                note: "On leave or inactive status",
                iconBg: "bg-amber-100 text-amber-700 ring-amber-200/70",
                icon: (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7a4 4 0 11-8 0 4 4 0 018 0zM9 14a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zM21 12h-6" />
                    </svg>
                ),
            },
            {
                id: "departments",
                label: "Departments",
                value: departmentCount,
                note: "Active company departments",
                iconBg: "bg-violet-100 text-violet-700 ring-violet-200/70",
                icon: (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                ),
            },
        ];
    }, [employees]);

    if (isLoading) {
        return (
            <div className="py-12 text-center text-sm text-slate-500">
                Loading dashboard metrics and charts...
            </div>
        );
    }

    return (
        <div className="space-y-6 md:mt-13">
            {/* রঙিন আইকনসহ সামারি কার্ড */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {summaryCards.map((item) => (
                    <Card key={item.id} className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <p className="text-sm font-medium text-slate-500">{item.label}</p>
                                <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                                    {item.value}
                                </p>
                            </div>
                            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ${item.iconBg}`}>
                                {item.icon}
                            </div>
                        </div>
                        <p className="mt-3 text-xs text-slate-500">{item.note}</p>
                    </Card>
                ))}
            </div>

            {/* Recharts গ্রাফ ও পাই চার্ট */}
            <EmployeeCharts employees={employees} />
        </div>
    );
}
