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

const STATUS_OPTIONS = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
];

export default function CreateEmployeePage() {
    const router = useRouter();
    const departmentOptions = useMemo(() => getDepartmentOptions(), []);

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
        createEmployee(formData);
        router.push("/employees");
        router.refresh();
    };

    return (
        <DashboardShell>
            <div className="mx-auto max-w-2xl space-y-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-bold tracking-tight text-slate-900">
                            Add Employee
                        </h2>
                        <p className="text-sm text-slate-500">
                            Create a new employee record and save it to local storage.
                        </p>
                    </div>

                    <Link href="/employees">
                        <Button variant="outline">Back to Employees</Button>
                    </Link>
                </div>

                <Card title="Employee Information">
                    <form onSubmit={handleSubmit} noValidate className="space-y-4">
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

                        <div className="flex items-center justify-end gap-2.5 pt-2">
                            <Link href="/employees">
                                <Button type="button" variant="outline">
                                    Cancel
                                </Button>
                            </Link>

                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-sky-800 hover:bg-sky-900 focus:ring-sky-800"
                            >
                                {isSubmitting ? "Saving..." : "Save Employee"}
                            </Button>
                        </div>
                    </form>
                </Card>

            </div>
        </DashboardShell>
    );
}