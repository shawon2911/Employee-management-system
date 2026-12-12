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
                    <div>
                        <h2 className="text-xl font-bold tracking-tight text-slate-900">
                            Dashboard Overview
                        </h2>
                        <p className="text-sm text-slate-500">
                            Quick summary of employees and department distribution.
                        </p>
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