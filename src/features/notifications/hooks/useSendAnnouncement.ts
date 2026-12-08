import { useMutation } from "@tanstack/react-query";
import { notificationService } from "../services/notificationService";
import type { CreateAnnouncementRequest } from "../types/notification.types";

interface SendAnnouncementVariables {
    courseId: string;
    request: CreateAnnouncementRequest;
}

export function useSendAnnouncement(instructorId: string) {
    return useMutation({
        mutationFn: ({ courseId, request }: SendAnnouncementVariables) =>
            notificationService.sendAnnouncement(courseId, request, instructorId),
    });
}