import { useMutation, useQueryClient } from "@tanstack/react-query";
import { questionService } from "../services/questionService";
import { queryKeys } from "@/lib/query/queryKeys";
import type { UpdateQuestionRequest } from "../types/question.types";

interface UpdateQuestionVariables {
    id: string;
    request: UpdateQuestionRequest;
    instructorId: string;
    courseId: string;
}

export function useUpdateQuestion() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, request, instructorId }: UpdateQuestionVariables) =>
            questionService.updateQuestion(id, request, instructorId),
        onSuccess: (updatedQuestion, variables) => {
            queryClient.setQueryData(queryKeys.questions.detail(updatedQuestion.id), updatedQuestion);
            queryClient.invalidateQueries({ queryKey: queryKeys.questions.course(variables.courseId) });
        },
    });
}
