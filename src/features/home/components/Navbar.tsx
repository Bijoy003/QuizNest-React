import { Link, useNavigate } from "react-router";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { getDashboardPath } from "@/features/auth/utils/roleRoutes";
import { APP, ROUTES, UI_TEXT } from "@/constants";

export default function Navbar() {
    const navigate = useNavigate();
    const { user, role, isAuthenticated, logout } = useAuth();

    const dashboardPath = isAuthenticated ? getDashboardPath(role) : ROUTES.home;

    function handleLogout() {
        logout();
        navigate(ROUTES.login, { replace: true });
    }

    return (
        <nav className="border-b bg-white">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                <Link to={ROUTES.home} className="text-2xl font-bold tracking-tight text-indigo-600">
                    {APP.name}
                </Link>

                <div className="hidden items-center gap-8 md:flex">
                    <a href="#features" className="text-sm text-gray-600 hover:text-indigo-600">
                        {UI_TEXT.nav.features}
                    </a>
                    <a href="#how-it-works" className="text-sm text-gray-600 hover:text-indigo-600">
                        {UI_TEXT.nav.howItWorks}
                    </a>
                </div>

                <div className="flex items-center gap-3">
                    {isAuthenticated ? (
                        <>
                            <Link
                                to={dashboardPath}
                                className="hidden text-sm font-medium text-gray-700 hover:text-indigo-600 sm:block"
                            >
                                {user?.name ?? UI_TEXT.common.dashboard}
                            </Link>

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                            >
                                {UI_TEXT.common.logout}
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to={ROUTES.login} className="text-sm font-medium text-gray-700 hover:text-indigo-600">
                                {UI_TEXT.nav.login}
                            </Link>

                            <Link
                                to={ROUTES.register}
                                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                            >
                                {UI_TEXT.nav.getStarted}
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
