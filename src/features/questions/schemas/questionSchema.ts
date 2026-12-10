import { z } from "zod";
import { MESSAGES, QUESTION_TYPE_VALUES } from "@/constants";

export const questionSchema = z.object({
    title: z.string().trim().min(3, MESSAGES.question.titleMin).max(150, MESSAGES.question.titleMax),
    content: z.string().trim().min(20, MESSAGES.question.contentMin).max(5000, MESSAGES.question.contentMax),
    type: z.enum(QUESTION_TYPE_VALUES),
});

export type QuestionFormValues = z.infer<typeof questionSchema>;
