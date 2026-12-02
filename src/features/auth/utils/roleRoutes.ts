import { ROUTES, USER_ROLES, type UserRole } from "@/constants";

/** The dashboard that matches a user's active role. */
export function getDashboardPath(role: UserRole | null | undefined): string {
    return role === USER_ROLES.INSTRUCTOR ? ROUTES.instructor.dashboard : ROUTES.student.dashboard;
}
