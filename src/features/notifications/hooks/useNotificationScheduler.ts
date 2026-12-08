import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { isApiMode } from "@/lib/api/mode";
import { runNotificationScheduler } from "../services/notificationScheduler";
import { notificationKeys } from "./useNotifications";

/** How often the scheduler checks for session events (reminders, start, end). */
const SCHEDULER_INTERVAL_MS = 30_000;

/**
 * Runs the session notification scheduler while mounted and refreshes the
 * notification caches whenever new notifications are created.
 */
export function useNotificationScheduler() {
    const queryClient = useQueryClient();

    useEffect(() => {
        if (isApiMode) return;

        const runScheduler = () => {
            const createdCount = runNotificationScheduler();

            if (createdCount > 0) {
                void queryClient.invalidateQueries({ queryKey: notificationKeys.all });
            }
        };

        runScheduler();

        const intervalId = window.setInterval(runScheduler, SCHEDULER_INTERVAL_MS);

        return () => window.clearInterval(intervalId);
    }, [queryClient]);
}
