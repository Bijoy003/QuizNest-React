import { Navigate, Outlet } from "react-router";
import { isApiMode } from "@/lib/api/mode";
import { useAuthStore } from "../stores/authStore";
import { useNotificationScheduler } from "@/features/notifications/hooks/useNotificationScheduler";
import { ROUTES, UI_TEXT } from "@/constants";

function NotificationScheduler() {
    useNotificationScheduler();

    return null;
}

export default function ProtectedRoute() {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const isInitialized = useAuthStore((state) => state.isInitialized);

    if (isApiMode && !isInitialized) {
        return <div className="p-8 text-center text-gray-500">{UI_TEXT.common.loading}</div>;
    }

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
