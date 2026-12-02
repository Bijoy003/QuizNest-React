import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sessionService } from "../services/sessionService";
import { queryKeys } from "@/lib/query/queryKeys";
import { notificationKeys } from "@/features/notifications/hooks/useNotifications";
import type { CreateSessionRequest } from "../types/session.types";

interface CreateSessionVariables {
    request: CreateSessionRequest;
    instructorId: string;
}

export function useCreateSession() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ request, instructorId }: CreateSessionVariables) =>
            sessionService.createSession(request, instructorId),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: queryKeys.sessions.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.sessions.course(variables.request.courseId) });
            queryClient.invalidateQueries({ queryKey: notificationKeys.all });
        },
    });
}
