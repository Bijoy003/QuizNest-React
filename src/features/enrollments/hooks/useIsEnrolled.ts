import { useQuery } from "@tanstack/react-query";
import { enrollmentService } from "../services/enrollmentService";
import { queryKeys } from "@/lib/query/queryKeys";

export function useIsEnrolled(courseId: string, studentId: string) {
    return useQuery({
        queryKey: [...queryKeys.enrollments.student(studentId), "course", courseId],
        queryFn: () => enrollmentService.isEnrolled(courseId, studentId),
        enabled: Boolean(courseId && studentId),
    });
}
