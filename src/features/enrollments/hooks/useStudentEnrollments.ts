import { useQuery } from "@tanstack/react-query";
import { enrollmentService } from "../services/enrollmentService";
import { queryKeys } from "@/lib/query/queryKeys";

export function useStudentEnrollments(studentId: string) {
    return useQuery({
        queryKey: queryKeys.enrollments.student(studentId),
        queryFn: () => enrollmentService.getStudentEnrollments(studentId),
        enabled: Boolean(studentId),
    });
}
