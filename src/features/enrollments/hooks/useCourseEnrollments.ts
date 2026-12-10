import { useQuery } from "@tanstack/react-query";
import { enrollmentService } from "../services/enrollmentService";
import { queryKeys } from "@/lib/query/queryKeys";

export function useCourseEnrollments(courseId: string, enabled = true) {
    return useQuery({
        queryKey: queryKeys.enrollments.course(courseId),
        queryFn: () => enrollmentService.getCourseEnrollments(courseId),
        enabled: Boolean(courseId) && enabled,
    });
}