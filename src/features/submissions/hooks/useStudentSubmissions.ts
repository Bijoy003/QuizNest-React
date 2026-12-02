import { useQuery } from "@tanstack/react-query";
import { submissionService } from "../services/submissionService";
import { queryKeys } from "@/lib/query/queryKeys";

export function useStudentSubmissions(studentId: string) {
    return useQuery({
        queryKey: queryKeys.submissions.student(studentId),
        queryFn: () => submissionService.getSubmissionsByStudent(studentId),
        enabled: Boolean(studentId),
    });
}

export function useStudentSessionSubmission(studentId: string, sessionId: string) {
    return useQuery({
        queryKey: queryKeys.submissions.studentSession(studentId, sessionId),
        queryFn: () => submissionService.getStudentSubmission(studentId, sessionId),
        enabled: Boolean(studentId && sessionId),
    });
}
