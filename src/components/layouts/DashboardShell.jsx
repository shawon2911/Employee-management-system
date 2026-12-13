"use client";

import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";

export default function DashboardShell({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        try {
            const saved = localStorage.getItem("ems_auth_user");
            if (saved) {
                setUser(JSON.parse(saved));
            }
        } catch {
            setUser(null);
        }
    }, []);

    return (
        <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className="flex min-w-0 flex-1 flex-col">
                <Header onMenuClick={() => setSidebarOpen(true)} user={user} />

                <main className="flex-1 p-4 sm:p-6">{children}</main>

                <Footer />
            </div>
        </div>
    );
}