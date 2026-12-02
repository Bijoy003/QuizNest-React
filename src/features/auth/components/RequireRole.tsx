import { useEffect } from "react";
import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "../stores/authStore";
import type { UserRole } from "../types/auth.types";
import { ROUTES } from "@/constants";

interface RequireRoleProps {
    role: UserRole;
}

export default function RequireRole({ role }: RequireRoleProps) {
    const user = useAuthStore((state) => state.user);
    const activeRole = useAuthStore((state) => state.activeRole);
    const setActiveRole = useAuthStore((state) => state.setActiveRole);

    const hasRole = user?.roles.includes(role) ?? false;

    useEffect(() => {
        if (hasRole && activeRole !== role) {
            setActiveRole(role);
        }
    }, [hasRole, activeRole, role, setActiveRole]);

    if (!hasRole) {
        return <Navigate to={ROUTES.unauthorized} replace />;
    }

    return <Outlet />;
}
