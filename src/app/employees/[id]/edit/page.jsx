import EditEmployeeClient from "@/components/Employees/EditEmployeeClient";
import { Suspense } from "react";



async function EditEmployeeWrapper({ params }) {
    const { id } = await params;
    return <EditEmployeeClient employeeId={id} />;
}


export default function EditEmployeePage({ params }) {
    return (
        <Suspense
            fallback={
                <div className="p-6 text-sm text-slate-500">
                    Loading edit form...
                </div>
            }
        >
            <EditEmployeeWrapper params={params} />
        </Suspense>
    );
}