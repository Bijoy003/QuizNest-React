import { useMutation, useQueryClient } from "@tanstack/react-query";
import { submissionService } from "../services/submissionService";
import { queryKeys } from "@/lib/query/queryKeys";
import type { CreateSubmissionRequest } from "../types/submission.types";

export function useSubmitAnswer(studentId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (request: CreateSubmissionRequest) => submissionService.submitAnswer(studentId, request),
        onSuccess: (submission) => {
            queryClient.invalidateQueries({ queryKey: queryKeys.submissions.session(submission.sessionId) });
            queryClient.invalidateQueries({ queryKey: queryKeys.submissions.student(studentId) });
            queryClient.invalidateQueries({
                queryKey: queryKeys.submissions.studentSession(studentId, submission.sessionId),
            });
        },
    });
}
