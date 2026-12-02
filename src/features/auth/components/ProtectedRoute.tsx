import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "../stores/authStore";
import { useNotificationScheduler } from "@/features/notifications/hooks/useNotificationScheduler";
import { ROUTES } from "@/constants";

function NotificationScheduler() {
    useNotificationScheduler();

    return null;
}

export default function ProtectedRoute() {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    if (!isAuthenticated) {
        return <Navigate to={ROUTES.login} replace />;
    }

    return (
        <>
            <NotificationScheduler />
            <Outlet />
        </>
    );
}
