import { Bell, BookOpen, CalendarClock, FileText, Home, LayoutDashboard, type LucideIcon } from "lucide-react";
import { ROUTES, UI_TEXT, USER_ROLES, type UserRole } from "@/constants";

export interface NavItem {
    label: string;
    to: string;
    icon: LucideIcon;
    /** Additional path prefixes that should mark this item as active (nested routes). */
    match?: string[];
}

export const NAV_BY_ROLE: Record<UserRole, NavItem[]> = {
    [USER_ROLES.INSTRUCTOR]: [
        {
            label: UI_TEXT.sidebar.dashboard,
            to: ROUTES.instructor.dashboard,
            icon: LayoutDashboard,
        },
        {
            label: UI_TEXT.sidebar.myCourses,
            to: ROUTES.instructor.courses,
            icon: BookOpen,
            match: ["/instructor/courses"],
        },
        {
            label: UI_TEXT.sidebar.sessions,
            to: ROUTES.instructor.sessions,
            icon: CalendarClock,
            match: ["/instructor/sessions", "/sessions"],
        },
    ],
    [USER_ROLES.STUDENT]: [
        {
            label: UI_TEXT.sidebar.dashboard,
            to: ROUTES.student.dashboard,
            icon: LayoutDashboard,
        },
        {
            label: UI_TEXT.sidebar.browseCourses,
            to: ROUTES.student.courses,
            icon: BookOpen,
        },
        {
            label: UI_TEXT.sidebar.sessions,
            to: ROUTES.student.sessions,
            icon: CalendarClock,
            match: ["/student/sessions", "/sessions"],
        },
        {
            label: UI_TEXT.sidebar.submissions,
            to: ROUTES.student.submissions,
            icon: FileText,
            match: ["/student/submissions"],
        },
    ],
};

export const ACCOUNT_NAV: NavItem[] = [
    {
        label: UI_TEXT.sidebar.notifications,
        to: ROUTES.notifications,
        icon: Bell,
    },
    {
        label: UI_TEXT.sidebar.home,
        to: ROUTES.home,
        icon: Home,
    },
];

/** True when the item's own path or one of its nested prefixes matches the current location. */
export function isNavItemActive(item: NavItem, pathname: string): boolean {
    if (pathname === item.to) return true;

    return (item.match ?? []).some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}
