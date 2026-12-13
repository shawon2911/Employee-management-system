import Link from "next/link";
import Button from "@/components/ui/Button";

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-sky-900  px-4 text-center">

            <div className="max-w-md space-y-5 rounded-xl border border-slate-200 bg-gray-300 p-8 shadow-sm">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-xl font-bold text-sky-800">
                    404
                </div>

                <div className="space-y-2">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Page Not Found
                    </h1>
                    <p className="text-sm text-slate-500">
                        The page you are looking for doesn&apos;t exist or may have been moved.
                    </p>
                </div>

                <div className="flex flex-col justify-center gap-2.5 pt-2 sm:flex-row">
                    <Link href="/dashboard">
                        <Button className="w-full bg-sky-800 hover:bg-sky-900 focus:ring-sky-800 sm:w-auto">
                            Go to Dashboard
                        </Button>
                    </Link>

                    <Link href="/employees">
                        <Button variant="outline" className="w-full sm:w-auto">
                            View Employees
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}