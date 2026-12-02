import { useAuthStore } from "../stores/authStore";

export function useAuth() {
    const user = useAuthStore((state) => state.user);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const activeRole = useAuthStore((state) => state.activeRole);
    const logout = useAuthStore((state) => state.logout);
    const setActiveRole = useAuthStore((state) => state.setActiveRole);

    const roles = user?.roles ?? [];
    const role = activeRole && roles.includes(activeRole) ? activeRole : (roles[0] ?? null);

    return {
        user,
        isAuthenticated,
        roles,
        role,
        hasRole: (candidate: (typeof roles)[number]) => roles.includes(candidate),
        logout,
        setActiveRole,
    };
}
