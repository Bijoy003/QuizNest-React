import { useMutation, useQueryClient } from "@tanstack/react-query";
import { questionService } from "../services/questionService";
import { queryKeys } from "@/lib/query/queryKeys";

interface DeleteQuestionVariables {
    id: string;
    instructorId: string;
    courseId: string;
}

export function useDeleteQuestion() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, instructorId }: DeleteQuestionVariables) => questionService.deleteQuestion(id, instructorId),
        onSuccess: (_, variables) => {
            queryClient.removeQueries({ queryKey: queryKeys.questions.detail(variables.id) });
            queryClient.invalidateQueries({ queryKey: queryKeys.questions.course(variables.courseId) });
            queryClient.invalidateQueries({ queryKey: queryKeys.courses.all });
        },
    });
}
