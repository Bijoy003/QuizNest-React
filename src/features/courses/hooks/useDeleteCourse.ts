import { useMutation, useQueryClient } from "@tanstack/react-query";
import { courseService } from "../services/courseService";
import { queryKeys } from "@/lib/query/queryKeys";

interface DeleteCourseVariables {
    id: string;
    instructorId: string;
}

export function useDeleteCourse() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id }: DeleteCourseVariables) => courseService.deleteCourse(id),
        onSuccess: (_, variables) => {
            queryClient.removeQueries({ queryKey: queryKeys.courses.detail(variables.id) });
            queryClient.invalidateQueries({ queryKey: queryKeys.courses.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.courses.instructor(variables.instructorId) });
        },
    });
}
