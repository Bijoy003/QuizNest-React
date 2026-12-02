import { useMemo } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useEnrolledCourses } from "@/features/enrollments/hooks/useEnrolledCourses";
import { useStudentSessions } from "../hooks/useSessions";
import SessionList from "../components/SessionList";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import { ROUTES, SESSION_STATUSES, UI_TEXT } from "@/constants";

export default function StudentSessionsPage() {
    const { user } = useAuth();
    const studentId = user?.id ?? "";

    const { data: courses = [], isLoading: coursesLoading, isError: coursesError } = useEnrolledCourses(studentId);

    const courseIds = useMemo(() => courses.map((course) => course.id), [courses]);
    const { data: sessions = [], isLoading: sessionsLoading, isError, error } = useStudentSessions(courseIds);

    const courseTitles = Object.fromEntries(courses.map((course) => [course.id, course.title]));

    const upcomingSessions = sessions.filter((session) => session.status === SESSION_STATUSES.SCHEDULED);
    const openSessions = sessions.filter((session) => session.status === SESSION_STATUSES.OPEN);
    const completedSessions = sessions.filter((session) => session.status === SESSION_STATUSES.COMPLETED);

    if (coursesLoading || sessionsLoading)
        return <div className="p-8 text-center">{UI_TEXT.common.loadingSessions}</div>;

    if (coursesError || isError) {
        return (
            <div className="p-8 text-center text-red-600">{error?.message ?? UI_TEXT.sessions.studentList.failed}</div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl space-y-8">
            <PageBreadcrumb
                items={[
                    { label: UI_TEXT.sidebar.dashboard, to: ROUTES.student.dashboard },
                    { label: UI_TEXT.sidebar.sessions },
                ]}
            />

            <section>
                <h1 className="text-3xl font-bold text-gray-900">{UI_TEXT.sessions.studentList.title}</h1>
                <p className="mt-2 text-gray-500">{UI_TEXT.sessions.studentList.subtitle}</p>
            </section>

            <section>
                <h2 className="mb-4 text-xl font-semibold text-gray-900">{UI_TEXT.sessions.studentList.open}</h2>
                <SessionList sessions={openSessions} courseTitles={courseTitles} />
            </section>

            <section>
                <h2 className="mb-4 text-xl font-semibold text-gray-900">{UI_TEXT.sessions.studentList.upcoming}</h2>
                <SessionList sessions={upcomingSessions} courseTitles={courseTitles} />
            </section>

            <section>
                <h2 className="mb-4 text-xl font-semibold text-gray-900">{UI_TEXT.sessions.studentList.completed}</h2>
                <SessionList sessions={completedSessions} courseTitles={courseTitles} />
            </section>
        </div>
    );
}
