import { useQuery } from "@tanstack/react-query";
import { courseService } from "../services/courseService";
import { queryKeys } from "@/lib/query/queryKeys";

export function useCourse(id: string) {
    return useQuery({
        queryKey: queryKeys.courses.detail(id),
        queryFn: () => courseService.getCourseById(id),
        enabled: Boolean(id),
    });
}
