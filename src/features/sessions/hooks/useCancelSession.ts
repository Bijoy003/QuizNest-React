import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sessionService } from "../services/sessionService";
import { queryKeys } from "@/lib/query/queryKeys";

interface CancelSessionVariables {
    id: string;
    instructorId: string;
    courseId: string;
}

export function useCancelSession() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, instructorId }: CancelSessionVariables) => sessionService.cancelSession(id, instructorId),
        onSuccess: (session, variables) => {
            queryClient.setQueryData(queryKeys.sessions.detail(session.id), session);
            queryClient.invalidateQueries({ queryKey: queryKeys.sessions.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.sessions.course(variables.courseId) });
        },
    });
}
