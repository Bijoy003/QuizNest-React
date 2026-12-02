import { useMemo } from "react";
import { useNotifications } from "./useNotifications";

export function useUnreadNotifications(userId: string) {
    const { data: notifications = [], ...query } = useNotifications(userId);

    const unreadNotifications = useMemo(
        () => notifications.filter((notification) => !notification.isRead),
        [notifications],
    );

    return {
        unreadNotifications,
        unreadCount: unreadNotifications.length,
        ...query,
    };
}
