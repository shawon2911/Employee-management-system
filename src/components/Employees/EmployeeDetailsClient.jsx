"use client";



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
import {useEmployeeStore} from "@/store/useEmployeeStore";


export default function EmployeeDetailsClient({ employeeId }) {
    const router = useRouter();
    // const employeeId = params?.id;

    // const [employee, setEmployee] = useState(null);

    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const employees = useEmployeeStore((state) => state.employees);
    const hasHydrated = useEmployeeStore((state) => state.hasHydrated);
    const isStoreLoading = useEmployeeStore((state) => state.isLoading);
    const syncEmployees = useEmployeeStore((state) => state.syncEmployess);
    const updateEmployee = useEmployeeStore((state) => state.updateEmployee);
    const deleteEmployee = useEmployeeStore((state) => state.deleteEmployee);

    useEffect(() => {
        if (!hasHydrated || !employeeId) return;

        const exists = employees.some((emp) => String(emp.id) === String(employeeId));
        if (!exists && employees.length === 0) {
            syncEmployees();
        }
    }, [hasHydrated, employeeId, employees, syncEmployees]);

    const employee = employees.find((emp) => String(emp.id) === String(employeeId)) || null;
    const isLoading = !hasHydrated || (isStoreLoading && !employee);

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
            <div className="mx-auto max-w-4xl space-y-6">
                {/* পেজ হেডার */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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
                                    d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"
                                />
                            </svg>
                        </div>

                        <div>
                            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                                Employee <span className="text-sky-800">Details</span>
                            </h2>
                            <p className="mt-0.5 text-sm text-slate-500">
                                Complete profile overview, employment record, and contact details.
                            </p>
                        </div>
                    </div>

                    <Link href="/employees">
                        <Button variant="outline" className="inline-flex items-center gap-1.5">
                            <svg
                                className="h-4 w-4 text-slate-500"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                                />
                            </svg>
                            Back to Employees
                        </Button>
                    </Link>
                </div>

                {/* লোডিং অবস্থা */}
                {isLoading && (
                    <Card>
                        <div className="flex flex-col items-center justify-center gap-2 py-10">
                            <div className="h-8 w-8 animate-spin rounded-full border-4 border-sky-100 border-t-sky-800" />
                            <p className="text-sm text-slate-500">Loading employee profile...</p>
                        </div>
                    </Card>
                )}

                {/* এমপ্লয়ি না পাওয়া গেলে */}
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

                {/* এমপ্লয়ি বিস্তারিত তথ্য */}
                {!isLoading && employee && (
                    <div className="space-y-6">
                        {/* কার্ড ১: প্রোফাইল হেডার ও অ্যাকশন বাটন */}
                        <Card>
                            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex items-center gap-4">
                                    {employee.avatar ? (
                                        <img
                                            src={employee.avatar}
                                            alt={employee.name}
                                            className="h-16 w-16 shrink-0 rounded-2xl border border-slate-200 bg-slate-100 object-cover shadow-2xs ring-4 ring-sky-50"
                                        />
                                    ) : (
                                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-700 to-sky-900 text-xl font-bold text-white shadow-2xs ring-4 ring-sky-50">
                                            {employee.name.charAt(0).toUpperCase()}
                                        </div>
                                    )}

                                    <div>
                                        <div className="flex flex-wrap items-center gap-2.5">
                                            <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                                                {employee.name}
                                            </h3>
                                            <StatusBadge status={employee.status} />
                                            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                                            ID #{employee.id}
                                        </span>
                                        </div>
                                        <p className="mt-1 text-sm font-medium text-slate-600">
                                            {employee.role} •{" "}
                                            <span className="text-sky-800">{employee.department}</span>
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2.5">
                                    <Link href={`/employees/${employee.id}/edit`}>
                                        <Button className="inline-flex items-center gap-1.5 bg-sky-800 hover:bg-sky-900 focus:ring-sky-800">
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                            </svg>
                                            Edit Profile
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="danger"
                                        onClick={() => setShowDeleteDialog(true)}
                                        className="inline-flex items-center gap-1.5"
                                    >
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                        Delete
                                    </Button>
                                </div>
                            </div>
                        </Card>

                        {/* কার্ড ২: চাকরি ও যোগাযোগের তথ্য (২ কলামে ভাগ করা, যাতে ফাঁকা ও পরিচ্ছন্ন থাকে) */}
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                            {/* বাম কার্ড: Employment Information */}
                            <Card title="Employment Information" subtitle="Department, role, and tenure">
                                <dl className="mt-4 space-y-3">
                                    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3">
                                        <dt className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                                            Department
                                        </dt>
                                        <dd className="text-sm font-medium text-slate-900">
                                            {employee.department || "—"}
                                        </dd>
                                    </div>

                                    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3">
                                        <dt className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                                            Designation
                                        </dt>
                                        <dd className="text-sm font-medium text-slate-900">
                                            {employee.role || "—"}
                                        </dd>
                                    </div>

                                    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3">
                                        <dt className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                                            Company
                                        </dt>
                                        <dd className="text-sm font-medium text-slate-900">
                                            {employee.companyName || "HR Desk Corp"}
                                        </dd>
                                    </div>
                                    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3">
                                        <dt className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                                            Joined Date
                                        </dt>
                                        <dd className="text-sm font-medium text-slate-900">
                                            {employee.joinedAt || "—"}
                                        </dd>
                                    </div>

                                    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3">
                                        <dt className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                                            System Role
                                        </dt>
                                        <dd className="text-sm font-medium capitalize text-slate-900">
                                            {employee.systemRole || "user"}
                                        </dd>
                                    </div>
                                </dl>
                            </Card>

                            {/* ডান কার্ড: Contact & Personal Details */}
                            <Card title="Contact & Personal" subtitle="Reachability and demographic details">
                                <dl className="mt-4 space-y-3">
                                    <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3">
                                        <dt className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                                            Email
                                        </dt>
                                        <dd className="truncate text-sm font-medium text-slate-900">
                                            {employee.email}
                                        </dd>
                                    </div>

                                    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3">
                                        <dt className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                                            Phone
                                        </dt>
                                        <dd className="text-sm font-medium text-slate-900">
                                            {employee.phone || "Not provided"}
                                        </dd>
                                    </div>

                                    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3">
                                        <dt className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                                            City
                                        </dt>
                                        <dd className="text-sm font-medium text-slate-900">
                                            {employee.city || "Not provided"}
                                        </dd>
                                    </div>

                                    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3">
                                        <dt className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                                            Age &amp; Gender
                                        </dt>
                                        <dd className="text-sm font-medium capitalize text-slate-900">
                                            {employee.age ? `${employee.age} yrs` : "—"} • {employee.gender || "—"}
                                        </dd>
                                    </div>

                                    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3">
                                        <dt className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                                            Blood Group
                                        </dt>
                                        <dd className="text-sm font-semibold text-sky-800">
                                            {employee.bloodGroup || "—"}
                                        </dd>
                                    </div>
                                </dl>
                            </Card>
                        </div>
                    </div>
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