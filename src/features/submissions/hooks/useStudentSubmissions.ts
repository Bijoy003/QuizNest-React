import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { submissionService } from "../services/submissionService";
import { queryKeys } from "@/lib/query/queryKeys";

export function useStudentSubmissions(studentId: string) {
    return useQuery({
        queryKey: queryKeys.submissions.student(studentId),
        queryFn: () => submissionService.getSubmissionsByStudent(studentId),
        enabled: Boolean(studentId),
    });
}

export function useStudentSubmissionsPage(
    studentId: string,
    page: number,
    pageSize: number,
    filters: { courseId?: string; search?: string } = {},
) {
    return useQuery({
        queryKey: [
            ...queryKeys.submissions.student(studentId),
            "page",
            page,
            pageSize,
            filters.courseId ?? "",
            filters.search ?? "",
        ],
        queryFn: () => submissionService.getStudentSubmissionsPage(studentId, page, pageSize, filters),
        enabled: Boolean(studentId),
        placeholderData: keepPreviousData,
    });
}

export function useStudentSessionSubmission(studentId: string, sessionId: string) {
    return useQuery({
        queryKey: queryKeys.submissions.studentSession(studentId, sessionId),
        queryFn: () => submissionService.getStudentSubmission(studentId, sessionId),
        enabled: Boolean(studentId && sessionId),
    });
}