import { useQueries, useQuery } from "@tanstack/react-query";
import { questionService } from "../services/questionService";
import { queryKeys } from "@/lib/query/queryKeys";

export function useQuestions(courseId: string) {
    return useQuery({
        queryKey: queryKeys.questions.course(courseId),
        queryFn: () => questionService.getQuestionsByCourse(courseId),
        enabled: Boolean(courseId),
    });
}

export function useQuestionsByCourses(courseIds: string[]) {
    return useQueries({
        queries: courseIds.map((courseId) => ({
            queryKey: queryKeys.questions.course(courseId),
            queryFn: () => questionService.getQuestionsByCourse(courseId),
            enabled: Boolean(courseId),
        })),
    });
}
