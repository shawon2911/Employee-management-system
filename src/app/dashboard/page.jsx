import Link from "next/link";
import DashboardShell from "@/components/layouts/DashboardShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

const SUMMARY_CARDS = [
    {
        id: "total",
        label: "Total employees",
        value: 50,
        note: "Overall workforce records",
    },
    {
        id: "active",
        label: "Active employees",
        value: 42,
        note: "Currently active on duty",
    },
    {
        id: "inactive",
        label: "Inactive employees",
        value: 8,
        note: "On leave or inactive status",
    },
    {
        id: "departments",
        label: "Departments",
        value: 5,
        note: "Active company departments",
    },
];

export default function DashboardPage() {
    return (
        <DashboardShell>
            <div className="space-y-6">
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
                                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                                    Dashboard <span className="text-sky-800">Overview</span>
                                </h2>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live Summary
            </span>
                            </div>
                            <p className="mt-1 text-sm text-slate-500">
                                Quick summary of employees and department distribution.
                            </p>
                        </div>
                    </div>


                    <div className="flex flex-wrap gap-2.5">
                        <Link href="/employees">
                            <Button variant="outline" className="hover:bg-sky-800 hover:text-white">View Employees</Button>
                        </Link>
                        <Link href="/employees/create">
                            <Button variant="primary" className="bg-sky-800 hover:bg-sky-600 text-white">Add Employee</Button>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {SUMMARY_CARDS.map((item) => (
                        <Card key={item.id}>
                            <p className="text-sm font-medium text-slate-500">{item.label}</p>
                            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                                {item.value}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">{item.note}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </DashboardShell>
    );
}