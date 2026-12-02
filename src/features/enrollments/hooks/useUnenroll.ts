import { useMutation, useQueryClient } from "@tanstack/react-query";
import { enrollmentService } from "../services/enrollmentService";
import { queryKeys } from "@/lib/query/queryKeys";

interface UnenrollVariables {
    courseId: string;
    studentId: string;
}

export function useUnenroll() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ courseId, studentId }: UnenrollVariables) => enrollmentService.unenroll(courseId, studentId),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: queryKeys.enrollments.student(variables.studentId) });
            queryClient.invalidateQueries({ queryKey: queryKeys.enrollments.course(variables.courseId) });
        },
    });
}
