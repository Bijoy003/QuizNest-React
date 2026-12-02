import { useMutation, useQueryClient } from "@tanstack/react-query";
import { courseService } from "../services/courseService";
import { queryKeys } from "@/lib/query/queryKeys";
import type { CreateCourseRequest } from "../types/course.types";

export function useCreateCourse(instructorId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (request: CreateCourseRequest) => courseService.createCourse(request, instructorId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.courses.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.courses.instructor(instructorId) });
        },
    });
}
