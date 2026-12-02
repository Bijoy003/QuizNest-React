import { z } from "zod";
import { MESSAGES } from "@/constants";

export const submissionSchema = z.object({
    answer: z.string().trim().min(1, MESSAGES.submission.answerRequired),
});

export type SubmissionFormValues = z.infer<typeof submissionSchema>;
