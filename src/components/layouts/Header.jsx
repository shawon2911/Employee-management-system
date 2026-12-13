"use client";

import Link from "next/link";
import {usePathname, useRouter} from "next/navigation";
import {useState} from "react";
import {fetchAndSyncEmployees} from "@/lib/employees";
import Button from "@/components/ui/Button";
import ConfirmationDialog from "@/components/ui/ConfirmationDialog";

export default function Header({ onMenuClick, user }) {
    const router = useRouter();
    const pathname = usePathname();

    const [showResetDialog, setShowResetDialog] = useState(false);
    const [isResetting, setIsResetting] = useState(false);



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
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={onMenuClick}
                    className="rounded-md border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
                    aria-label="Open menu"
                >
                    ☰
                </button>
                <h1 className="text-base font-semibold text-slate-800 sm:text-lg">
                    Employee Management
                </h1>
            </div>

            <div className="flex items-center gap-3">
               <div className={"border rounded-md  border-slate-200 p-2 text-slate-700"}>
                   <Link
                       href="/profile"
                       className="hidden text-sm text-slate-600 hover:text-slate-900 sm:inline b"
                   >
                       {user?.email || "HR Admin"}
                   </Link>
               </div>

                <div className="flex items-center gap-2.5">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowResetDialog(true)}
                        className="border-sky-800/30 text-sky-800 hover:bg-sky-50"
                    >
                        Reset Data
                    </Button>
                </div>
                <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium bg-red-800 hover:bg-red-700 text-white hover:scale-[1.050]"
                >
                    Logout
                </button>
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