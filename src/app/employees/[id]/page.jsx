import { Suspense } from "react";
import EmployeeDetailsClient from "@/components/Employees/EmployeeDetailsClient";
import Loading from "@/app/employees/[id]/loading";



async function EmployeeDetailsWrapper({ params }) {
    const { id } = await params;
    return <EmployeeDetailsClient employeeId={id} />;
}
export default function EmployeeDetailsPage({ params }) {
    return (
        <Suspense
            fallback={
                <Loading />
            }
        >
            <EmployeeDetailsWrapper params={params} />
        </Suspense>
    );
}