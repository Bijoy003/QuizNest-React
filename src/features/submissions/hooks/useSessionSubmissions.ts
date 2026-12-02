import { useQuery } from "@tanstack/react-query";
import { submissionService } from "../services/submissionService";
import { queryKeys } from "@/lib/query/queryKeys";

export function useSessionSubmissions(sessionId: string) {
    return useQuery({
        queryKey: queryKeys.submissions.session(sessionId),
        queryFn: () => submissionService.getSubmissionsBySession(sessionId),
        enabled: Boolean(sessionId),
    });
}
