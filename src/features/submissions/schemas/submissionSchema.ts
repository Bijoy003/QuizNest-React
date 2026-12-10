import { z } from "zod";
import { MESSAGES } from "@/constants";

export const submissionSchema = z.object({
    answer: z.string().trim().min(1, MESSAGES.submission.answerRequired).max(5000, MESSAGES.submission.answerMax),
});

export type SubmissionFormValues = z.infer<typeof submissionSchema>;
