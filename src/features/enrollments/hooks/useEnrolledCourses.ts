import { useQuery } from "@tanstack/react-query";
import { enrollmentService } from "../services/enrollmentService";
import { queryKeys } from "@/lib/query/queryKeys";

export function useEnrolledCourses(studentId: string) {
    return useQuery({
        queryKey: [...queryKeys.enrollments.student(studentId), "courses"],
        queryFn: () => enrollmentService.getEnrolledCourses(studentId),
        enabled: Boolean(studentId),
    });
}
