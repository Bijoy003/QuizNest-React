import { useQuery } from "@tanstack/react-query";
import { courseService } from "../services/courseService";
import { queryKeys } from "@/lib/query/queryKeys";

export function useCourses() {
    return useQuery({
        queryKey: queryKeys.courses.all,
        queryFn: courseService.getCourses,
    });
}
