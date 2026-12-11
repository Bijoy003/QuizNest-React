import { useMutation, useQueryClient } from "@tanstack/react-query";
import { questionService } from "../services/questionService";
import { queryKeys } from "@/lib/query/queryKeys";
import type { CreateQuestionRequest } from "../types/question.types";

interface CreateQuestionVariables {
    request: CreateQuestionRequest;
    instructorId: string;
}

export function useCreateQuestion() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ request, instructorId }: CreateQuestionVariables) =>
            questionService.createQuestion(request, instructorId),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: queryKeys.questions.course(variables.request.courseId) });
            queryClient.invalidateQueries({ queryKey: queryKeys.courses.all });
        },
    });
}
