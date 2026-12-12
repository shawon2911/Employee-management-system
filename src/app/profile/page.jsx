"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import DashboardShell from "@/components/layouts/DashboardShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import { DEMO_CREDENTIALS } from "@/lib/auth";

export default function ProfilePage() {
    const router = useRouter();
    const [profile, setProfile] = useState({
        name: "HR Administrator",
        email: DEMO_CREDENTIALS.email,
        role: "HR & People Operations",
        authMode: "Local Session",
    });

    useEffect(() => {
        if (typeof window === "undefined") return;

        try {
            const rawAuth = localStorage.getItem("ems_auth");
            if (!rawAuth) return;

            const parsed = JSON.parse(rawAuth);
            if (parsed && typeof parsed === "object") {
                setProfile((prev) => ({
                    ...prev,
                    name: parsed.name || prev.name,
                    email: parsed.email || prev.email,
                    role: parsed.role || prev.role,
                }));
            }
        } catch {
            // Fallback to default demo profile if stored value is plain string or invalid JSON
        }
    }, []);

    const handleSignOut = () => {
        if (typeof window !== "undefined") {
            localStorage.removeItem("ems_auth");
            document.cookie =
                "ems_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax";
        }
        router.push("/login");
        router.refresh();
    };

    return (
        <DashboardShell>
            <div className="mx-auto max-w-3xl space-y-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-bold tracking-tight text-slate-900">
                            Profile
                        </h2>
                        <p className="text-sm text-slate-500">
                            Manage your account details and active workspace session.
                        </p>
                    </div>

                    <Link href="/employees">
                        <Button variant="outline">Back to Employees</Button>
                    </Link>
                </div>

                <Card>
                    <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-800 text-lg font-bold text-white">
                                {profile.name.charAt(0).toUpperCase()}
                            </div>

                            <div>
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <h3 className="text-lg font-semibold text-slate-900">
                                        {profile.name}
                                    </h3>
                                    <StatusBadge status="active" />
                                </div>
                                <p className="text-sm text-slate-500">{profile.role}</p>
                            </div>
                        </div>

                        <Button variant="outline" onClick={handleSignOut}>
                            Sign Out
                        </Button>
                    </div>

                    <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                Email Address
                            </dt>
                            <dd className="mt-1 text-sm text-slate-900">{profile.email}</dd>
                        </div>

                        <div>
                            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                Role
                            </dt>
                            <dd className="mt-1 text-sm text-slate-900">{profile.role}</dd>
                        </div>

                        <div>
                            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                Department
                            </dt>
                            <dd className="mt-1 text-sm text-slate-900">Human Resources</dd>
                        </div>

                        <div>
                            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                Office Location
                            </dt>
                            <dd className="mt-1 text-sm text-slate-900">Dhaka, Bangladesh</dd>
                        </div>
                    </dl>
                </Card>
            </div>
        </DashboardShell>
    );
}