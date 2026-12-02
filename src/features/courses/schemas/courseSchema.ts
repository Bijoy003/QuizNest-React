import { z } from "zod";
import { MESSAGES } from "@/constants";

export const courseSchema = z.object({
    title: z.string().trim().min(3, MESSAGES.course.titleMin).max(100, MESSAGES.course.titleMax),
    description: z.string().trim().min(10, MESSAGES.course.descriptionMin),
});

export type CourseFormValues = z.infer<typeof courseSchema>;
