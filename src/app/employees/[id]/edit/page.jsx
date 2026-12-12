"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import DashboardShell from "@/components/layouts/DashboardShell";
import Card from "@/components/ui/Card";
import TextField from "@/components/ui/TextField";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import {
    fetchAndSyncEmployees,
    getDepartmentOptions,
    getEmployeeById,
    updateEmployee,
} from "@/lib/employees";

const STATUS_OPTIONS = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
];

export default function EditEmployeePage() {
    const params = useParams();
    const router = useRouter();
    const employeeId = params?.id;

    const departmentOptions = useMemo(() => getDepartmentOptions(), []);

    const [employee, setEmployee] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        department: "",
        role: "",
        city: "",
        status: "active",
    });
    const [errors, setErrors] = useState({});
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        let active = true;

        async function loadEmployee() {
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
                if (found) {
                    setFormData({
                        name: found.name || "",
                        email: found.email || "",
                        phone: found.phone || "",
                        department: found.department || "",
                        role: found.role || "",
                        city: found.city || "",
                        status: found.status === "inactive" ? "inactive" : "active",
                    });
                }
                setIsLoading(false);
            }
        }

        loadEmployee();

        return () => {
            active = false;
        };
    }, [employeeId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    const validate = () => {
        const nextErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.name.trim()) {
            nextErrors.name = "Full name is required.";
        }

        if (!formData.email.trim()) {
            nextErrors.email = "Email address is required.";
        } else if (!emailRegex.test(formData.email.trim())) {
            nextErrors.email = "Please enter a valid email address.";
        }

        if (!formData.department) {
            nextErrors.department = "Please select a department.";
        }

        if (!formData.role.trim()) {
            nextErrors.role = "Job role is required.";
        }

        return nextErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!employee) return;

        const nextErrors = validate();
        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors);
            return;
        }

        setIsSaving(true);
        updateEmployee(employee.id, {
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            department: formData.department,
            role: formData.role.trim(),
            city: formData.city.trim(),
            status: formData.status,
        });

        router.push(`/employees/${employee.id}`);
        router.refresh();
    };

    return (
        <DashboardShell>
            <div className="mx-auto max-w-2xl space-y-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-bold tracking-tight text-slate-900">
                            Edit Employee
                        </h2>
                        <p className="text-sm text-slate-500">
                            Update employee details and persist changes to local storage.
                        </p>
                    </div>

                    <Link href={employee ? `/employees/${employee.id}` : "/employees"}>
                        <Button variant="outline">Back</Button>
                    </Link>
                </div>

                {isLoading && (
                    <Card>
                        <p className="py-6 text-center text-sm text-slate-500">
                            Loading employee data...
                        </p>
                    </Card>
                )}

                {!isLoading && !employee && (
                    <Card title="Employee Not Found">
                        <p className="text-sm text-slate-600">
                            No employee record matches ID #{employeeId}.
                        </p>
                        <div className="mt-4">
                            <Link href="/employees">
                                <Button className="bg-sky-800 hover:bg-sky-900 focus:ring-sky-800">
                                    Back to Employees
                                </Button>
                            </Link>
                        </div>
                    </Card>
                )}

                {!isLoading && employee && (
                    <Card title={`Editing: ${employee.name}`}>
                        <form onSubmit={handleSubmit} noValidate className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <TextField
                                    label="Full Name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    error={errors.name}
                                    required
                                />

                                <TextField
                                    label="Email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    error={errors.email}
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <Select
                                    label="Department"
                                    name="department"
                                    value={formData.department}
                                    onChange={handleChange}
                                    options={departmentOptions}
                                    placeholder="Select Department"
                                    error={errors.department}
                                    required
                                />

                                <TextField
                                    label="Role / Designation"
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    error={errors.role}
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <TextField
                                    label="Phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />

                                <TextField
                                    label="City"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                />

                                <Select
                                    label="Status"
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    options={STATUS_OPTIONS}
                                />
                            </div>

                            <div className="flex items-center justify-end gap-2.5 pt-2">
                                <Link href={`/employees/${employee.id}`}>
                                    <Button type="button" variant="outline">
                                        Cancel
                                    </Button>
                                </Link>

                                <Button
                                    type="submit"
                                    disabled={isSaving}
                                    className="bg-sky-800 hover:bg-sky-900 focus:ring-sky-800"
                                >
                                    {isSaving ? "Updating..." : "Save Changes"}
                                </Button>
                            </div>
                        </form>
                    </Card>
                )}
            </div>
        </DashboardShell>
    );
}