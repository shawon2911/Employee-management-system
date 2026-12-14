import EditEmployeeClient from "@/components/Employees/EditEmployeeClient";
import { Suspense } from "react";
import Loading from "@/app/employees/[id]/loading";




async function EditEmployeeWrapper({ params }) {
    const { id } = await params;
    return <EditEmployeeClient employeeId={id} />;
}


export default function EditEmployeePage({ params }) {
    return (
        <Suspense
            fallback={
                <Loading />
            }
        >
            <EditEmployeeWrapper params={params} />
        </Suspense>
    );
}