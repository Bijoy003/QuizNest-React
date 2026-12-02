import { useQuery } from "@tanstack/react-query";
import { questionService } from "../services/questionService";
import { queryKeys } from "@/lib/query/queryKeys";

export function useQuestion(id: string, enabled = true) {
    return useQuery({
        queryKey: queryKeys.questions.detail(id),
        queryFn: () => questionService.getQuestionById(id),
        enabled: Boolean(id) && enabled,
    });
}
