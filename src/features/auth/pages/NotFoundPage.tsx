import { Link } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { getDashboardPath } from "../utils/roleRoutes";
import { APP, ROUTES, UI_TEXT } from "@/constants";

export default function NotFoundPage() {
    const { isAuthenticated, role } = useAuth();

    const dashboardPath = getDashboardPath(role);

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">{APP.name}</p>
            <h1 className="mt-4 text-7xl font-bold tracking-tight text-gray-900">404</h1>
            <h2 className="mt-3 text-2xl font-semibold text-gray-900">{UI_TEXT.auth.notFound.title}</h2>
            <p className="mt-2 max-w-md text-gray-600">{UI_TEXT.auth.notFound.description}</p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                    to={ROUTES.home}
                    className="rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700"
                >
                    {UI_TEXT.common.goHome}
                </Link>

                {isAuthenticated && (
                    <Link
                        to={dashboardPath}
                        className="rounded-lg border border-gray-300 bg-white px-5 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
                    >
                        {UI_TEXT.common.goToDashboard}
                    </Link>
                )}
            </div>
        </div>
    );
}
