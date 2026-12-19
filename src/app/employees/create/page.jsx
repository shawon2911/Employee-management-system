"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import DashboardShell from "@/components/layouts/DashboardShell";
import Card from "@/components/ui/Card";
import TextField from "@/components/ui/TextField";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { createEmployee, getDepartmentOptions } from "@/lib/employees";
import {useEmployeeStore} from "@/store/useEmployeeStore";

const STATUS_OPTIONS = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
];

export default function CreateEmployeePage() {
    const router = useRouter();
    const departmentOptions = useMemo(() => getDepartmentOptions(), []);
    const addEmployee = useEmployeeStore((state) => state.addEmployee);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        department: "",
        role: "",
        city: "",
        status: "active",
        joinedAt: "",
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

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
        const nextErrors = validate();

        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors);
            return;
        }

        setIsSubmitting(true);
        const newEmployee = {
            id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            department: formData.department,
            role: formData.role.trim(),
            city: formData.city.trim(),
            status: formData.status || "active",
            joinedAt: formData.joinedAt || new Date().toISOString().slice(0, 10),
        };
        addEmployee(newEmployee);
        setIsSubmitting(false);
        router.push("/employees");
        router.refresh();
    };

    return (
        <DashboardShell>
            <div className="mx-auto max-w-2xl space-y-6">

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
                                    d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                                />
                            </svg>
                        </div>

                        <div>
                            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl">
                                Add <span className="text-sky-800 dark:text-sky-600">Employee</span>
                            </h2>
                            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                                Create a new employee profile and save it to your directory.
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


                <Card
                    title="Employee Information"
                    subtitle="Fields marked as required must be filled before saving."
                >
                    <form onSubmit={handleSubmit} noValidate className="space-y-6">

                        <div className="space-y-4">
                            <div className="border-b border-slate-100 pb-2">
                                <h3 className="text-xs font-semibold tracking-wider text-sky-800 uppercase">
                                    Basic &amp; Role Details
                                </h3>
                            </div>

                            <TextField
                                label="Full Name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g. Tanvir Ahmed"
                                error={errors.name}
                                required
                            />

                            <TextField
                                label="Email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="e.g. tanvir@company.com"
                                error={errors.email}
                                required
                            />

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
                                placeholder="e.g. Frontend Engineer"
                                error={errors.role}
                                required
                            />

                            <TextField
                                label="Joining Date (Optional)"
                                name="joinedAt"
                                type="date"
                                value={formData.joinedAt}
                                onChange={handleChange}
                            />
                        </div>


                        <div className="space-y-4">
                            <div className="border-b border-slate-100 pb-2">
                                <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                                    Contact &amp; Status
                                </h3>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <TextField
                                    label="Phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+880 1700-000000"
                                />

                                <TextField
                                    label="City"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    placeholder="Dhaka"
                                />

                                <Select
                                    label="Status"
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    options={STATUS_OPTIONS}
                                />
                            </div>
                        </div>


                        <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
                            <Link href="/employees">
                                <Button type="button" variant="outline">
                                    Cancel
                                </Button>
                            </Link>

                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="inline-flex items-center gap-1.5 bg-sky-800 px-5 hover:bg-sky-900 focus:ring-sky-800"
                            >
                                <svg
                                    className="h-4 w-4"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M5 13l4 4L19 7"
                                    />
                                </svg>
                                {isSubmitting ? "Saving..." : "Save Employee"}
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </DashboardShell>

    );
}