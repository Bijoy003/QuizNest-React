import { z } from "zod";
import { MESSAGES } from "@/constants";

export const sessionSchema = z
    .object({
        courseId: z.string().min(1, MESSAGES.session.selectCourse),
        scheduledAt: z.string().min(1, MESSAGES.session.selectDateTime),
    })
    .refine(
        (data) => {
            const scheduledDate = new Date(data.scheduledAt);
            return !Number.isNaN(scheduledDate.getTime());
        },
        {
            message: MESSAGES.session.invalidDateTime,
            path: ["scheduledAt"],
        },
    )
    .refine(
        (data) => {
            return new Date(data.scheduledAt).getTime() > Date.now();
        },
        {
            message: MESSAGES.session.futureRequired,
            path: ["scheduledAt"],
        },
    );

export type SessionFormValues = z.infer<typeof sessionSchema>;
