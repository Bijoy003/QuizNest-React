import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { courseService } from "../services/courseService";
import { queryKeys } from "@/lib/query/queryKeys";

export function useInstructorCourses(instructorId: string) {
    return useQuery({
        queryKey: queryKeys.courses.instructor(instructorId),
        queryFn: () => courseService.getCoursesByInstructor(instructorId),
        enabled: Boolean(instructorId),
    });
}

export function useInstructorCoursesPage(instructorId: string, page: number, pageSize: number) {
    return useQuery({
        queryKey: [...queryKeys.courses.instructor(instructorId), "page", page, pageSize],
        queryFn: () => courseService.getInstructorCoursesPage(instructorId, page, pageSize),
        enabled: Boolean(instructorId),
        placeholderData: keepPreviousData,
    });
}