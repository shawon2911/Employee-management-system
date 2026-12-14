"use client";

import Link from "next/link";
import {usePathname, useRouter} from "next/navigation";
import {useState} from "react";
import {fetchAndSyncEmployees} from "@/lib/employees";
import Button from "@/components/ui/Button";
import ConfirmationDialog from "@/components/ui/ConfirmationDialog";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Header({ onMenuClick, user }) {
    const router = useRouter();
    const pathname = usePathname();

    const [showResetDialog, setShowResetDialog] = useState(false);
    const [isResetting, setIsResetting] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);




    const handleLogout = () => {
        if (typeof window !== "undefined") {
            localStorage.removeItem("ems_auth_user");
            document.cookie = "ems_auth=; path=/; max-age=0";
        }
        // router.push("/login");
        window.location.href = "/login";
        router.refresh();
    };


    const handleConfirmReset = async () => {
        setIsResetting(true);
        try {
            await fetchAndSyncEmployees({ forceRefresh: true });
            setShowResetDialog(false);

            if (pathname?.startsWith("/employees")) {
                router.refresh();
                window.location.reload();
            }
        }
         finally {
            setIsResetting(false);
        }
    };

    return (
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white dark:bg-slate-900 dark:border-slate-800 px-4 sm:px-6">
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={onMenuClick}
                    className="rounded-md border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
                    aria-label="Open menu"
                >
                    ☰
                </button>
                <div className="flex items-center gap-3">

                    <div>
                        <h1 className="text-base font-bold leading-tight tracking-tight text-slate-900 dark:text-slate-100 sm:text-lg">
                            Employee Management
                        </h1>
                        <p className="hidden text-xs text-slate-500 dark:text-slate-400 sm:block">
                            HR Operations &amp; Staff Directory
                        </p>
                    </div>
                </div>

            </div>

            <div className="flex items-center gap-3">
                <div className="relative">
                    {/* প্রোফাইল আইকন বাটন (ক্লিক করলে খুলবে, আবার ক্লিক করলে বন্ধ হবে) */}
                    <button
                        type="button"
                        onClick={() => setIsProfileOpen((prev) => !prev)}
                        className=""
                    >
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-800 text-xs font-bold text-white">
                            {user?.email ? (
                                user.email.charAt(0).toUpperCase()
                            ) : (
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
                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                    />
                                </svg>
                            )}
                        </div>


                    </button>

                    {/* ড্রপডাউন মেনু */}
                    {isProfileOpen && (
                        <div className="absolute right-0 z-50 mt-2 w-60 rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg">
                            {/* ইমেইল */}
                            <div className="border-b border-slate-100 px-4 py-2.5">
                                <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                    Signed in as
                                </p>
                                <p className="mt-0.5 truncate text-sm font-semibold text-slate-900">
                                    {user?.email || "hr@company.com"}
                                </p>
                            </div>

                            {/* My Profile লিংক */}
                            <div className="py-1">
                                <Link
                                    href="/profile"
                                    onClick={() => setIsProfileOpen(false)}
                                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50 hover:text-sky-800"
                                >
                                    <svg
                                        className="h-4 w-4 text-slate-400"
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
                                    My Profile
                                </Link>
                            </div>

                            {/* Sign Out বাটন */}
                            <div className="border-t border-slate-100 pt-1 ">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsProfileOpen(false);
                                        handleLogout();
                                    }}
                                    className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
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
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <ThemeToggle />


                <div className="flex items-center gap-2.5">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowResetDialog(true)}
                        className="border-sky-800/30  hover:border-sky-300- hover:bg-sky-50 hover:text-sky-600"
                    >
                        Reset Data
                    </Button>
                </div>

                <div className={'hidden md:block'}>
                    <Button
                        variant="outline"
                        onClick={handleLogout}
                        className=" items-center gap-1.5 border-slate-200 text-slate-700 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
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
            </div>

            <ConfirmationDialog
                isOpen={showResetDialog}
                title="Reset Employee Data"
                message="This will replace local employee changes with fresh data from the API. Continue?"
                confirmText="Reset"
                cancelText="Cancel"
                variant="danger"
                isLoading={isResetting}
                onConfirm={handleConfirmReset}
                onCancel={() => setShowResetDialog(false)}
            />
        </header>


    );
}