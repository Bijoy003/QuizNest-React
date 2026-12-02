import { useMutation, useQueryClient } from "@tanstack/react-query";
import { courseService } from "../services/courseService";
import { queryKeys } from "@/lib/query/queryKeys";
import type { UpdateCourseRequest } from "../types/course.types";

interface UpdateCourseVariables {
    id: string;
    request: UpdateCourseRequest;
}

export function useUpdateCourse() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, request }: UpdateCourseVariables) => courseService.updateCourse(id, request),
        onSuccess: (updatedCourse) => {
            queryClient.setQueryData(queryKeys.courses.detail(updatedCourse.id), updatedCourse);
            queryClient.invalidateQueries({ queryKey: queryKeys.courses.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.courses.instructor(updatedCourse.instructorId) });
        },
    });
}
