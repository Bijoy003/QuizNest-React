import { useEffect } from "react";
import { isApiMode } from "@/lib/api/mode";
import { authService } from "../services/authService";
import { useAuthStore } from "../stores/authStore";

export default function AuthBootstrap() {
    const clearUser = useAuthStore((state) => state.clearUser);
    const setUser = useAuthStore((state) => state.setUser);
    const setInitialized = useAuthStore((state) => state.setInitialized);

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

    return null;
}