import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { ROUTES, UI_TEXT } from "@/constants";

export default function UnauthorizedPage() {
    const navigate = useNavigate();
    const { isAuthenticated, logout } = useAuth();

    function handleLogout() {
        logout();
        navigate(ROUTES.login, { replace: true });
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
            <h1 className="text-4xl font-bold text-gray-900">403</h1>
            <h2 className="mt-3 text-xl font-semibold">{UI_TEXT.auth.unauthorized.title}</h2>
            <p className="mt-2 text-gray-600">{UI_TEXT.auth.unauthorized.description}</p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                    to={ROUTES.home}
                    className="rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white hover:bg-indigo-700"
                >
                    {UI_TEXT.common.goHome}
                </Link>

                {isAuthenticated && (
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="rounded-lg border border-red-200 bg-white px-5 py-3 font-medium text-red-600 transition hover:bg-red-50"
                    >
                        {UI_TEXT.common.logout}
                    </button>
                )}
            </div>
        </div>
    );
}
