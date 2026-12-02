import { useQuery } from "@tanstack/react-query";
import { notificationService } from "../services/notificationService";

export const notificationKeys = {
    all: ["notifications"] as const,
    user: (userId: string) => ["notifications", "user", userId] as const,
};

export function useNotifications(userId: string) {
    return useQuery({
        queryKey: notificationKeys.user(userId),
        queryFn: () => notificationService.getNotifications(userId),
        enabled: !!userId,
    });
}
