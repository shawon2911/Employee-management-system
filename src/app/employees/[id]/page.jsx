import { Suspense } from "react";
import EmployeeDetailsClient from "@/components/Employees/EmployeeDetailsClient";


async function EmployeeDetailsWrapper({ params }) {
    const { id } = await params;
    return <EmployeeDetailsClient employeeId={id} />;
}
export default function EmployeeDetailsPage({ params }) {
    return (
        <Suspense
            fallback={
                <div className="p-6 text-sm text-slate-500">
                    Loading employee details...
                </div>
            }
        >
            <EmployeeDetailsWrapper params={params} />
        </Suspense>
    );
}