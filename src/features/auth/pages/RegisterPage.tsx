import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authService } from "../services/authService";
import { useAuthStore } from "../stores/authStore";
import { useAuth } from "../hooks/useAuth";
import { getDashboardPath } from "../utils/roleRoutes";
import { registerSchema, type RegisterFormValues } from "../schemas/authSchema";
import { isApiMode } from "@/lib/api/mode";
import { APP, LABELS, MESSAGES, ROUTES, UI_TEXT, USER_ROLES, USER_ROLE_VALUES } from "@/constants";

export default function RegisterPage() {
    const [error, setError] = useState("");
    const setUser = useAuthStore((state) => state.setUser);
    const isInitialized = useAuthStore((state) => state.isInitialized);
    const { isAuthenticated, role } = useAuth();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
            roles: [USER_ROLES.STUDENT],
        },
    });

    // Registration is only available to signed-out visitors.
    if (isApiMode && !isInitialized) {
        return <div className="p-8 text-center text-gray-500">{UI_TEXT.common.loading}</div>;
    }

    if (isAuthenticated) {
        return <Navigate to={getDashboardPath(role)} replace />;
    }

    async function onSubmit(values: RegisterFormValues) {
        setError("");

        try {
            const user = await authService.register({
                name: values.name,
                email: values.email,
                password: values.password,
                roles: values.roles,
            });
            setUser(user);
            navigate(getDashboardPath(user.roles[0]), { replace: true });
        } catch (error) {
            setError(error instanceof Error ? error.message : MESSAGES.auth.registerFailed);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-10">
            <div className="w-full max-w-md rounded-2xl border bg-white p-8 shadow-sm">
                <Link to={ROUTES.home} className="text-xl font-bold text-indigo-600">
                    {APP.name}
                </Link>

                <h1 className="mt-6 text-2xl font-bold text-gray-900">{UI_TEXT.auth.register.title}</h1>
                <p className="mt-2 text-sm text-gray-500">{UI_TEXT.auth.register.subtitle}</p>

                <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
                    <div>
                        <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700">
                            {UI_TEXT.auth.register.name}
                        </label>

                        <input
                            id="name"
                            type="text"
                            autoComplete="name"
                            placeholder={UI_TEXT.auth.register.namePlaceholder}
                            {...register("name")}
                            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />
                        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
                            {UI_TEXT.auth.register.email}
                        </label>

                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            placeholder={UI_TEXT.auth.register.emailPlaceholder}
                            {...register("email")}
                            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />
                        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">
                            {UI_TEXT.auth.register.password}
                        </label>

                        <input
                            id="password"
                            type="password"
                            autoComplete="new-password"
                            placeholder={UI_TEXT.auth.register.passwordPlaceholder}
                            maxLength={72}
                            {...register("password")}
                            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />
                        {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-gray-700">
                            {UI_TEXT.auth.register.confirmPassword}
                        </label>

                        <input
                            id="confirmPassword"
                            type="password"
                            autoComplete="new-password"
                            {...register("confirmPassword")}
                            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />
                        {errors.confirmPassword && (
                            <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>
                        )}
                    </div>

                    <fieldset>
                        <legend className="mb-1 block text-sm font-medium text-gray-700">
                            {UI_TEXT.auth.register.roles}
                        </legend>
                        <p className="mb-2 text-xs text-gray-500">{UI_TEXT.auth.register.rolesHint}</p>

                        <div className="space-y-2">
                            {USER_ROLE_VALUES.map((roleValue) => (
                                <label
                                    key={roleValue}
                                    className="flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm text-gray-700 has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50"
                                >
                                    <input
                                        type="checkbox"
                                        value={roleValue}
                                        {...register("roles")}
                                        className="size-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                    />
                                    {LABELS.userRole[roleValue]}
                                </label>
                            ))}
                        </div>

                        {errors.roles && <p className="mt-1 text-sm text-red-600">{errors.roles.message}</p>}
                    </fieldset>

                    {error && <p className="text-sm text-red-600">{error}</p>}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isSubmitting ? UI_TEXT.auth.register.submitting : UI_TEXT.auth.register.submit}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-500">
                    {UI_TEXT.auth.register.haveAccount}{" "}
                    <Link to={ROUTES.login} className="font-medium text-indigo-600 hover:text-indigo-700">
                        {UI_TEXT.auth.register.signIn}
                    </Link>
                </p>
            </div>
        </div>
    );
}
