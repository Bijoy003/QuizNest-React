import { useCallback, useEffect } from "react";
import { isApiMode } from "@/lib/api/mode";
import { authService } from "../services/authService";
import { useAuthStore } from "../stores/authStore";
import { setUnauthorizedHandler } from "@/lib/api/client";
import { queryClient } from "@/lib/query/queryClient";
import { onRemoteLogout, signalLogout } from "../utils/sessionSync";
import { ROUTES } from "@/constants";

export default function AuthBootstrap() {
    const clearUser = useAuthStore((state) => state.clearUser);
    const setUser = useAuthStore((state) => state.setUser);
    const setInitialized = useAuthStore((state) => state.setInitialized);

    const resetSession = useCallback(() => {
        useAuthStore.getState().clearUser();
        queryClient.clear();

        if (window.location.pathname === ROUTES.login) return;

        const returnTo = encodeURIComponent(window.location.pathname + window.location.search);
        window.location.replace(`${ROUTES.login}?returnTo=${returnTo}`);
    }, []);

    useEffect(() => {
        let cancelled = false;

        async function bootstrap() {
            if (!isApiMode) {
                setInitialized(true);
                return;
            }

            // API mode must not trust a stale localStorage session.
            clearUser();

            try {
                const user = await authService.getCurrentUser();

                if (!cancelled && user) {
                    setUser(user);
                }
            } catch (error) {
                console.error("Failed to restore the API session.", error);
            } finally {
                if (!cancelled) {
                    setInitialized(true);
                }
            }
        }

        void bootstrap();

        return () => {
            cancelled = true;
        };
    }, [clearUser, setInitialized, setUser]);

    useEffect(() => {
        setUnauthorizedHandler(() => {
            resetSession();
            signalLogout();
        });

        return () => setUnauthorizedHandler(null);
    }, [resetSession]);

    // Another tab logged out or hit a 401: drop this tab's session too.
    useEffect(() => onRemoteLogout(resetSession), [resetSession]);

    return null;
}