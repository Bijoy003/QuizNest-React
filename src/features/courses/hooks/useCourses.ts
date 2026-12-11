import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { courseService } from "../services/courseService";
import { queryKeys } from "@/lib/query/queryKeys";

export function useCourses() {
    return useQuery({
        queryKey: queryKeys.courses.all,
        queryFn: courseService.getCourses,
    });
}

export function useCoursesPage(page: number, pageSize: number, search = "") {
    return useQuery({
        queryKey: [...queryKeys.courses.all, "page", page, pageSize, search],
        queryFn: () => courseService.getCoursesPage(page, pageSize, search),
        placeholderData: keepPreviousData,
    });
}