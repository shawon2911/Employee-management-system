"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import DashboardShell from "@/components/layouts/DashboardShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import TextField from "@/components/ui/TextField";
import Select from "@/components/ui/Select";
import Table from "@/components/ui/Table";
import StatusBadge from "@/components/ui/StatusBadge";
import ConfirmationDialog from "@/components/ui/ConfirmationDialog";
import {
    deleteEmployee,
    fetchAndSyncEmployees,
    getDepartmentOptions,
} from "@/lib/employees";

const PAGE_SIZE = 8;

const STATUS_OPTIONS = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
];

export default function EmployeesPage() {
    const [employees, setEmployees] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    const [searchQuery, setSearchQuery] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const [employeeToDelete, setEmployeeToDelete] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const departmentOptions = useMemo(() => getDepartmentOptions(), []);

    useEffect(() => {
        let active = true;

        async function loadEmployees() {
            setIsLoading(true);
            setError("");

            try {
                const data = await fetchAndSyncEmployees();
                if (active) {
                    setEmployees(data);
                }
            } catch (err) {
                if (active) {
                    setError(err?.message || "Could not load employees.");
                }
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

    const handleRetry = async () => {
        setIsLoading(true);
        setError("");
        try {
            const data = await fetchAndSyncEmployees({ forceRefresh: true });
            setEmployees(data);
        } catch (err) {
            setError(err?.message || "Could not reload employees.");
        } finally {
            setIsLoading(false);
        }
    };

    const filteredEmployees = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();

        return employees.filter((emp) => {
            const matchesSearch =
                !q ||
                emp.name.toLowerCase().includes(q) ||
                emp.email.toLowerCase().includes(q) ||
                emp.role.toLowerCase().includes(q);

            const matchesDepartment =
                !departmentFilter || emp.department === departmentFilter;

            const matchesStatus =
                !statusFilter || emp.status.toLowerCase() === statusFilter.toLowerCase();

            return matchesSearch && matchesDepartment && matchesStatus;
        });
    }, [employees, searchQuery, departmentFilter, statusFilter]);

    const totalPages = Math.max(1, Math.ceil(filteredEmployees.length / PAGE_SIZE));
    const safePage = Math.min(currentPage, totalPages);

    const paginatedEmployees = useMemo(() => {
        const startIndex = (safePage - 1) * PAGE_SIZE;
        return filteredEmployees.slice(startIndex, startIndex + PAGE_SIZE);
    }, [filteredEmployees, safePage]);

    const handleConfirmDelete = () => {
        if (!employeeToDelete) return;

        setIsDeleting(true);
        const updated = deleteEmployee(employeeToDelete.id);
        setEmployees(updated);
        setIsDeleting(false);
        setEmployeeToDelete(null);
    };

    const columns = [
        {
            key: "name",
            label: "Employee",
            render: (row) => (
                <div className="flex items-center gap-3">
                    {row.avatar ? (
                        <img
                            src={row.avatar}
                            alt={row.name}
                            className="h-9 w-9 rounded-full border border-slate-200 object-cover bg-slate-100"
                        />
                    ) : (
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-xs font-semibold text-sky-800">
                            {row.name.charAt(0).toUpperCase()}
                        </div>
                    )}
                    <div>
                        <p className="font-medium text-slate-900">{row.name}</p>
                        <p className="text-xs text-slate-500">{row.email}</p>
                    </div>
                </div>
            ),
        },
        {
            key: "department",
            label: "Department",
        },
        {
            key: "role",
            label: "Role",
        },
        {
            key: "status",
            label: "Status",
            render: (row) => <StatusBadge status={row.status} />,
        },
        {
            key: "actions",
            label: "Actions",
            render: (row) => (
                <div className="flex items-center gap-2">
                    <Link href={`/employees/${row.id}`}>
                        <Button variant="outline" className="px-2.5 py-1 text-xs hover:bg-sky-800 hover:text-white">
                            View
                        </Button>
                    </Link>
                    <Link href={`/employees/${row.id}/edit`}>
                        <Button variant="secondary" className="px-2.5 py-1 text-xs">
                            Edit
                        </Button>
                    </Link>
                    <Button
                        variant="danger"
                        className="px-2.5 py-1 text-xs"
                        onClick={() => setEmployeeToDelete(row)}
                    >
                        Delete
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <DashboardShell>
            <div className="space-y-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="flex items-center gap-2.5">
                            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100  sm:text-2xl">
                                Employees
                            </h2>
                            <span className="inline-flex items-center rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-800 ring-1 ring-inset ring-sky-200">
            {filteredEmployees.length} / {employees.length}
        </span>
                        </div>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 ">
                            Manage staff profiles, departments, and active status.
                        </p>
                    </div>


                    <Link href="/employees/create">
                        <Button className="bg-sky-800 hover:bg-sky-900 dark:bg-sky-700  focus:ring-sky-800">
                            Add Employee
                        </Button>
                    </Link>
                </div>

                <Card>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <TextField
                            label="Search"
                            name="search"
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setCurrentPage(1);
                            }}
                            placeholder="Search by name, email, or role..."
                        />

                        <Select
                            label="Department"
                            name="department"
                            value={departmentFilter}
                            onChange={(e) => {
                                setDepartmentFilter(e.target.value);
                                setCurrentPage(1);
                            }}
                            options={departmentOptions}
                            placeholder="All Departments"
                        />

                        <Select
                            label="Status"
                            name="status"
                            value={statusFilter}
                            onChange={(e) => {
                                setStatusFilter(e.target.value);
                                setCurrentPage(1);
                            }}
                            options={STATUS_OPTIONS}
                            placeholder="All Statuses"
                        />
                    </div>
                </Card>

                {isLoading && (
                    <Card>
                        <p className="py-6 text-center text-sm text-slate-500">
                            Loading employees from API...
                        </p>
                    </Card>
                )}

                {!isLoading && error && (
                    <Card>
                        <div className="flex flex-col items-center justify-center gap-3 py-6 text-center">
                            <p className="text-sm font-medium text-red-600">{error}</p>
                            <Button variant="outline" onClick={handleRetry}>
                                Retry
                            </Button>
                        </div>
                    </Card>
                )}

                {!isLoading && !error && (
                    <>
                        <Table
                            columns={columns}
                            rows={paginatedEmployees}
                            rowKey="id"
                            emptyMessage="No employees match your current search or filter criteria."
                        />

                        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                            <p className="text-xs text-slate-500 dark:text-slate-300 ">
                                Page {safePage} of {totalPages}
                            </p>

                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    disabled={safePage <= 1}
                                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                                >
                                    Previous
                                </Button>
                                <Button
                                    variant="outline"
                                    disabled={safePage >= totalPages}
                                    onClick={() =>
                                        setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                                    }
                                >
                                    Next
                                </Button>
                            </div>
                        </div>
                    </>
                )}

                <ConfirmationDialog
                    isOpen={Boolean(employeeToDelete)}
                    title="Delete Employee"
                    message={
                        employeeToDelete
                            ? `Are you sure you want to remove ${employeeToDelete.name}? This action updates your local employee list.`
                            : ""
                    }
                    confirmText="Delete"
                    cancelText="Cancel"
                    variant="danger"
                    isLoading={isDeleting}
                    onConfirm={handleConfirmDelete}
                    onCancel={() => setEmployeeToDelete(null)}
                />
            </div>
        </DashboardShell>
    );
}