import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router";
import { authService } from "../services/authService";
import { useAuthStore } from "../stores/authStore";
import { useAuth } from "../hooks/useAuth";
import { getDashboardPath } from "../utils/roleRoutes";
import { isApiMode } from "@/lib/api/mode";
import { APP, DEMO_PASSWORD, DEMO_USERS, LABELS, MESSAGES, ROUTES, UI_TEXT } from "@/constants";

const DEMO_ACCOUNTS = Object.values(DEMO_USERS);

export default function LoginPage() {
    const [email, setEmail] = useState<string>(DEMO_USERS.instructor.email);
    const [password, setPassword] = useState<string>(DEMO_PASSWORD);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const setUser = useAuthStore((state) => state.setUser);
    const isInitialized = useAuthStore((state) => state.isInitialized);
    const { isAuthenticated, role } = useAuth();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    function getReturnTo(): string | null {
        const returnTo = searchParams.get("returnTo");

        if (!returnTo || !returnTo.startsWith("/") || returnTo.startsWith("//")) return null;
        if (returnTo.startsWith(ROUTES.login)) return null;

        return returnTo;
    }

    async function signIn(emailToUse: string, passwordToUse: string) {
        setError("");
        setIsLoading(true);

        try {
            const user = await authService.login({ email: emailToUse, password: passwordToUse });
            setUser(user);
            navigate(getReturnTo() ?? getDashboardPath(user.roles[0]), { replace: true });
        } catch (error) {
            setError(error instanceof Error ? error.message : MESSAGES.auth.loginFailed);
        } finally {
            setIsLoading(false);
        }
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        await signIn(email, password);
    }

    function handleDemoLogin(demoEmail: string) {
        setEmail(demoEmail);
        setPassword(DEMO_PASSWORD);
        void signIn(demoEmail, DEMO_PASSWORD);
    }

    if (isApiMode && !isInitialized) {
        return <div className="p-8 text-center text-gray-500">{UI_TEXT.common.loading}</div>;
    }

    // Already signed in: go back to the page that required the session, or the dashboard.
    if (isAuthenticated) {
        return <Navigate to={getReturnTo() ?? getDashboardPath(role)} replace />;
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-10">
            <div className="w-full max-w-md rounded-2xl border bg-white p-8 shadow-sm">
                <Link to={ROUTES.home} className="text-xl font-bold text-indigo-600">
                    {APP.name}
                </Link>

                <h1 className="mt-6 text-2xl font-bold text-gray-900">{UI_TEXT.auth.login.title}</h1>
                <p className="mt-2 text-sm text-gray-500">{UI_TEXT.auth.login.subtitle}</p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
                            {UI_TEXT.auth.login.email}
                        </label>

                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">
                            {UI_TEXT.auth.login.password}
                        </label>

                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            autoComplete="current-password"
                            required
                            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />
                    </div>

                    {error && <p className="text-sm text-red-600">{error}</p>}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isLoading ? UI_TEXT.auth.login.submitting : UI_TEXT.auth.login.submit}
                    </button>
                </form>

                <div className="mt-8 border-t pt-6">
                    <p className="text-sm font-medium text-gray-700">{UI_TEXT.auth.login.demoTitle}</p>
                    <p className="mt-1 text-xs text-gray-500">{UI_TEXT.auth.login.demoDescription}</p>

                    <div className="mt-3 space-y-2">
                        {DEMO_ACCOUNTS.map((account) => (
                            <button
                                key={account.email}
                                type="button"
                                onClick={() => handleDemoLogin(account.email)}
                                disabled={isLoading}
                                className="flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition hover:border-indigo-300 hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <span className="min-w-0">
                                    <span className="block truncate text-sm font-medium text-gray-900">
                                        {account.name}
                                    </span>
                                    <span className="block truncate text-xs text-gray-500">{account.email}</span>
                                </span>

                                <span className="shrink-0 rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-medium text-indigo-700">
                                    {account.roles.map((accountRole) => LABELS.userRole[accountRole]).join(" + ")}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                <p className="mt-6 text-center text-sm text-gray-500">
                    {UI_TEXT.auth.login.noAccount}{" "}
                    <Link to={ROUTES.register} className="font-medium text-indigo-600 hover:text-indigo-700">
                        {UI_TEXT.auth.login.createAccount}
                    </Link>
                </p>
            </div>
        </div>
    );
}
