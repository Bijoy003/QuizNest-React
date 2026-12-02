import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notificationService } from "../services/notificationService";
import { notificationKeys } from "./useNotifications";

export function useNotificationActions(userId: string) {
    const queryClient = useQueryClient();

    const refreshNotifications = () => queryClient.invalidateQueries({ queryKey: notificationKeys.user(userId) });

    const markAsReadMutation = useMutation({
        mutationFn: (notificationId: string) => notificationService.markAsRead(notificationId),
        onSuccess: refreshNotifications,
    });

    const markAllAsReadMutation = useMutation({
        mutationFn: () => notificationService.markAllAsRead(userId),
        onSuccess: refreshNotifications,
    });

    const deleteMutation = useMutation({
        mutationFn: (notificationId: string) => notificationService.deleteNotification(notificationId),
        onSuccess: refreshNotifications,
    });

    const deleteAllMutation = useMutation({
        mutationFn: () => notificationService.deleteAll(userId),
        onSuccess: refreshNotifications,
    });

    return {
        markAsRead: markAsReadMutation.mutate,
        markAllAsRead: markAllAsReadMutation.mutate,
        deleteNotification: deleteMutation.mutate,
        deleteAll: deleteAllMutation.mutate,
        isMarkingAsRead: markAsReadMutation.isPending,
        isDeleting: deleteMutation.isPending,
    };
}
