import { useMutation, useQueryClient } from "@tanstack/react-query";
import { enrollmentService } from "../services/enrollmentService";
import { queryKeys } from "@/lib/query/queryKeys";

interface EnrollVariables {
    courseId: string;
    studentId: string;
}

export function useEnroll() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ courseId, studentId }: EnrollVariables) => enrollmentService.enroll(courseId, studentId),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: queryKeys.enrollments.student(variables.studentId) });
            queryClient.invalidateQueries({ queryKey: queryKeys.enrollments.course(variables.courseId) });
        },
    });
}
