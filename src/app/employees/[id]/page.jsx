"use client";
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import DashboardShell from "@/components/layouts/DashboardShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import ConfirmationDialog from "@/components/ui/ConfirmationDialog";
import {
    deleteEmployee,
    fetchAndSyncEmployees,
    getEmployeeById,
} from "@/lib/employees";

export default function EmployeeDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const employeeId = params?.id;

    const [employee, setEmployee] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        let active = true;

        async function loadRecord() {
            if (!employeeId) return;
            setIsLoading(true);

            let found = getEmployeeById(employeeId);
            if (!found) {
                try {
                    await fetchAndSyncEmployees();
                    found = getEmployeeById(employeeId);
                } catch {
                    found = null;
                }
            }

            if (active) {
                setEmployee(found);
                setIsLoading(false);
            }
        }

        loadRecord();

        return () => {
            active = false;
        };
    }, [employeeId]);

    const handleConfirmDelete = () => {
        if (!employee) return;

        setIsDeleting(true);
        deleteEmployee(employee.id);
        setIsDeleting(false);
        setShowDeleteDialog(false);
        router.push("/employees");
        router.refresh();
    };

    return (
        <DashboardShell>
            <div className="mx-auto max-w-3xl space-y-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-bold tracking-tight text-slate-900">
                            Employee Details
                        </h2>
                        <p className="text-sm text-slate-500">
                            View complete employee record and manage actions.
                        </p>
                    </div>

                    <Link href="/employees">
                        <Button variant="outline">Back to Employees</Button>
                    </Link>
                </div>

                {isLoading && (
                    <Card>
                        <p className="py-6 text-center text-sm text-slate-500">
                            Loading employee profile...
                        </p>
                    </Card>
                )}

                {!isLoading && !employee && (
                    <Card title="Employee Not Found">
                        <p className="text-sm text-slate-600">
                            No employee record matches ID #{employeeId}. It may have been removed.
                        </p>
                        <div className="mt-4">
                            <Link href="/employees">
                                <Button className="bg-sky-800 hover:bg-sky-900 focus:ring-sky-800">
                                    Return to List
                                </Button>
                            </Link>
                        </div>
                    </Card>
                )}

                {!isLoading && employee && (
                    <Card>
                        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-4">
                                {employee.avatar ? (
                                    <img
                                        src={employee.avatar}
                                        alt={employee.name}
                                        className="h-14 w-14 rounded-full border border-slate-200 bg-slate-100 object-cover"
                                    />
                                ) : (
                                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-lg font-bold text-sky-800">
                                        {employee.name.charAt(0).toUpperCase()}
                                    </div>
                                )}

                                <div>
                                    <div className="flex flex-wrap items-center gap-2.5">
                                        <h3 className="text-lg font-semibold text-slate-900">
                                            {employee.name}
                                        </h3>
                                        <StatusBadge status={employee.status} />
                                    </div>
                                    <p className="text-sm text-slate-500">{employee.role}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <Link href={`/employees/${employee.id}/edit`}>
                                    <Button className="bg-sky-800 hover:bg-sky-900 focus:ring-sky-800">
                                        Edit
                                    </Button>
                                </Link>
                                <Button
                                    variant="danger"
                                    onClick={() => setShowDeleteDialog(true)}
                                >
                                    Delete
                                </Button>
                            </div>
                        </div>

                        <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                    Email
                                </dt>
                                <dd className="mt-1 text-sm text-slate-900">{employee.email}</dd>
                            </div>

                            <div>
                                <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                    Department
                                </dt>
                                <dd className="mt-1 text-sm text-slate-900">
                                    {employee.department}
                                </dd>
                            </div>

                            <div>
                                <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                    Phone
                                </dt>
                                <dd className="mt-1 text-sm text-slate-900">
                                    {employee.phone || "Not provided"}
                                </dd>
                            </div>

                            <div>
                                <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                    City
                                </dt>
                                <dd className="mt-1 text-sm text-slate-900">
                                    {employee.city || "Not provided"}
                                </dd>
                            </div>

                            <div>
                                <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                    Company
                                </dt>
                                <dd className="mt-1 text-sm text-slate-900">
                                    {employee.companyName || "Company"}
                                </dd>
                            </div>

                            <div>
                                <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                    Joined Date
                                </dt>
                                <dd className="mt-1 text-sm text-slate-900">
                                    {employee.joinedAt || "—"}
                                </dd>
                            </div>
                        </dl>
                    </Card>
                )}

                <ConfirmationDialog
                    isOpen={showDeleteDialog}
                    title="Delete Employee"
                    message={
                        employee
                            ? `Are you sure you want to delete ${employee.name}?`
                            : ""
                    }
                    confirmText="Delete"
                    cancelText="Cancel"
                    variant="danger"
                    isLoading={isDeleting}
                    onConfirm={handleConfirmDelete}
                    onCancel={() => setShowDeleteDialog(false)}
                />
            </div>
        </DashboardShell>
    );
}