"use client";

import { useMemo } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    PieChart,
    Pie,
    Cell,
    Legend,
} from "recharts";
import Card from "@/components/ui/Card";

const PIE_COLORS = ["#075985", "#0d9488", "#f59e0b", "#6366f1", "#ec4899"];

export default function EmployeeCharts({ employees = [] }) {
    // ১. ডিপার্টমেন্ট অনুযায়ী হিসাব
    const departmentData = useMemo(() => {
        const map = {};
        employees.forEach((emp) => {
            const dept = emp.department || "General";
            map[dept] = (map[dept] || 0) + 1;
        });
        return Object.entries(map)
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count);
    }, [employees]);

    // ২. জেন্ডার অনুযায়ী হিসাব (Male / Female)
    const genderData = useMemo(() => {
        const map = {};
        employees.forEach((emp) => {
            const g = emp.gender
                ? emp.gender.charAt(0).toUpperCase() + emp.gender.slice(1)
                : "Unknown";
            map[g] = (map[g] || 0) + 1;
        });
        return Object.entries(map).map(([name, value]) => ({ name, value }));
    }, [employees]);

    // ৩. বয়স গ্রুপ অনুযায়ী হিসাব (Age Groups)
    const ageGroupData = useMemo(() => {
        const groups = {
            "20-29": 0,
            "30-39": 0,
            "40-49": 0,
            "50+": 0,
        };
        employees.forEach((emp) => {
            const age = Number(emp.age) || 0;
            if (age >= 20 && age <= 29) groups["20-29"]++;
            else if (age >= 30 && age <= 39) groups["30-39"]++;
            else if (age >= 40 && age <= 49) groups["40-49"]++;
            else if (age >= 50) groups["50+"]++;
        });
        return Object.entries(groups).map(([range, count]) => ({ range, count }));
    }, [employees]);

    // ৪. সিস্টেম রোল অনুযায়ী হিসাব (Admin, Moderator, User)
    const roleData = useMemo(() => {
        const map = {};
        employees.forEach((emp) => {
            const r = emp.systemRole
                ? emp.systemRole.charAt(0).toUpperCase() + emp.systemRole.slice(1)
                : "User";
            map[r] = (map[r] || 0) + 1;
        });
        return Object.entries(map).map(([name, value]) => ({ name, value }));
    }, [employees]);

    return (
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 md:mt-15 md:mb-10">
            {/* চার্ট ১: Department Bar Chart */}
            <Card title="Employees by Department" subtitle="Headcount distribution across teams">
                <div className="mt-4 h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={departmentData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis
                                dataKey="name"
                                tick={{ fontSize: 11, fill: "#64748b" }}
                                angle={-20}
                                textAnchor="end"
                                interval={0}
                                axisLine={false}
                                tickLine={false}
                            />
                            <YAxis
                                allowDecimals={false}
                                tick={{ fontSize: 12, fill: "#64748b" }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <Tooltip cursor={{ fill: "#f1f5f9" }} />
                            <Bar dataKey="count" name="Employees" fill="#075985" radius={[6, 6, 0, 0]} barSize={32} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </Card>

            {/* চার্ট ২: Gender Donut Chart */}
            <Card title="Gender Diversity" subtitle="Male vs Female workforce ratio">
                <div className="mt-4 h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={genderData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={90}
                                paddingAngle={4}
                            >
                                {genderData.map((_, index) => (
                                    <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </Card>

            {/* চার্ট ৩: Age Distribution Bar Chart */}
            <Card title="Age Distribution" subtitle="Employees grouped by age brackets">
                <div className="mt-4 h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={ageGroupData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis
                                dataKey="range"
                                tick={{ fontSize: 12, fill: "#64748b" }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <YAxis
                                allowDecimals={false}
                                tick={{ fontSize: 12, fill: "#64748b" }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <Tooltip cursor={{ fill: "#f1f5f9" }} />
                            <Bar dataKey="count" name="Employees" fill="#0d9488" radius={[6, 6, 0, 0]} barSize={40} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </Card>

            {/* চার্ট ৪: Access Role Pie Chart */}
            <Card title="Access Roles" subtitle="Admin, Moderator & User breakdown">
                <div className="mt-4 h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={roleData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={90}
                                label={({ name, percent }) =>
                                    `${name} ${(percent * 100).toFixed(0)}%`
                                }
                            >
                                {roleData.map((_, index) => (
                                    <Cell key={index} fill={PIE_COLORS[(index + 2) % PIE_COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </Card>
        </div>
    );
}
