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
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                />
                            </svg>
                        </div>

                        <div>
                            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                                Account <span className="text-sky-800">Profile</span>
                            </h2>
                            <p className="mt-0.5 text-sm text-slate-500">
                                Manage your account details and active workspace session.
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

                {/* প্রোফাইল কার্ড */}
                <Card>
                    {/* উপরের আইডেন্টিটি ও সাইন-আউট অংশ */}
                    <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-700 to-sky-900 text-xl font-bold text-white shadow-sm ring-4 ring-sky-50">
                                {profile.name.charAt(0).toUpperCase()}
                            </div>

                            <div>
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                                        {profile.name}
                                    </h3>
                                    <StatusBadge status="active" />
                                </div>
                                <p className="mt-0.5 text-sm font-medium text-slate-500">
                                    {profile.role}
                                </p>
                            </div>
                        </div>

                        <Button
                            variant="outline"
                            onClick={handleSignOut}
                            className="inline-flex items-center gap-1.5 border-slate-200 text-slate-700 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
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
                                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                />
                            </svg>
                            Sign Out
                        </Button>
                    </div>

                    {/* বিস্তারিত তথ্য সেকশন */}
                    <div className="mt-6">
                        <h4 className="mb-4 text-xs font-semibold tracking-wider text-sky-800 uppercase">
                            Workspace &amp; Contact Information
                        </h4>

                        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {/* Email Address */}
                            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-sky-800 shadow-2xs ring-1 ring-slate-200/70">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <dt className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                        Email Address
                                    </dt>
                                    <dd className="mt-0.5 truncate text-sm font-medium text-slate-900">
                                        {profile.email}
                                    </dd>
                                </div>
                            </div>

                            {/* Role */}
                            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-sky-800 shadow-2xs ring-1 ring-slate-200/70">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <dt className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                        Role
                                    </dt>
                                    <dd className="mt-0.5 text-sm font-medium text-slate-900">
                                        {profile.role}
                                    </dd>
                                </div>
                            </div>

                            {/* Department */}
                            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-sky-800 shadow-2xs ring-1 ring-slate-200/70">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <dt className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                        Department
                                    </dt>
                                    <dd className="mt-0.5 text-sm font-medium text-slate-900">
                                        Human Resources
                                    </dd>
                                </div>
                            </div>

                            {/* 2. Employee ID */}
                            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-sky-800 shadow-2xs ring-1 ring-slate-200/70">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <dt className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                        Employee ID
                                    </dt>
                                    <dd className="mt-0.5 text-sm font-medium text-slate-900">
                                        EMP-HR-1042
                                    </dd>
                                </div>
                            </div>

                            {/* 3. Phone Number */}
                            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-sky-800 shadow-2xs ring-1 ring-slate-200/70">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <dt className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                        Phone Number
                                    </dt>
                                    <dd className="mt-0.5 text-sm font-medium text-slate-900">
                                        +880 1711-234567
                                    </dd>
                                </div>
                            </div>

                            {/* 4. Reporting Manager */}
                            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-sky-800 shadow-2xs ring-1 ring-slate-200/70">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <dt className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                        Reporting To
                                    </dt>
                                    <dd className="mt-0.5 text-sm font-medium text-slate-900">
                                        Nusrat Jahan (VP of People)
                                    </dd>
                                </div>
                            </div>

                            {/* 5. Joining Date */}
                            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-sky-800 shadow-2xs ring-1 ring-slate-200/70">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <dt className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                        Joined Date
                                    </dt>
                                    <dd className="mt-0.5 text-sm font-medium text-slate-900">
                                        14 March, 2023
                                    </dd>
                                </div>
                            </div>

                            {/* 6. Shift & Work Mode */}
                            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-sky-800 shadow-2xs ring-1 ring-slate-200/70">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <dt className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                        Work Schedule
                                    </dt>
                                    <dd className="mt-0.5 text-sm font-medium text-slate-900">
                                        Sun – Thu (9:30 AM – 6:30 PM)
                                    </dd>
                                </div>
                            </div>

                            {/* 7. Access Level */}
                            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-sky-800 shadow-2xs ring-1 ring-slate-200/70">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <dt className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                        Access Level
                                    </dt>
                                    <dd className="mt-0.5 text-sm font-medium text-slate-900">
                                        HR Admin (Full Permissions)
                                    </dd>
                                </div>
                            </div>

                            {/* Office Location */}
                            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-sky-800 shadow-2xs ring-1 ring-slate-200/70">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <dt className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                        Office Location
                                    </dt>
                                    <dd className="mt-0.5 text-sm font-medium text-slate-900">
                                        Dhaka, Bangladesh
                                    </dd>
                                </div>
                            </div>
                        </dl>
                    </div>
                </Card>
            </div>
        </DashboardShell>

    );
}