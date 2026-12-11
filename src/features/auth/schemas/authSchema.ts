import { z } from "zod";
import { MESSAGES, USER_ROLE_VALUES } from "@/constants";

export const registerSchema = z
    .object({
        name: z.string().trim().min(2, MESSAGES.auth.nameMin).max(60, MESSAGES.auth.nameMax),
        email: z.email(MESSAGES.auth.invalidEmail),
        password: z.string().min(6, MESSAGES.auth.passwordMin).max(72, MESSAGES.auth.passwordMax),
        confirmPassword: z.string(),
        roles: z.array(z.enum(USER_ROLE_VALUES)).min(1, MESSAGES.auth.rolesRequired),
    })
    .refine((values) => values.password === values.confirmPassword, {
        message: MESSAGES.auth.passwordMismatch,
        path: ["confirmPassword"],
    });

export type RegisterFormValues = z.infer<typeof registerSchema>;
