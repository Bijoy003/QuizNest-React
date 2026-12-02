import { Link } from "react-router";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useCourses } from "@/features/courses/hooks/useCourses";
import { useEnrolledCourses } from "@/features/enrollments/hooks/useEnrolledCourses";
import { useMemo } from "react";
import { useStudentSessions } from "@/features/sessions/hooks/useSessions";
import { useStudentSubmissions } from "@/features/submissions/hooks/useStudentSubmissions";
import type { Course } from "@/features/courses/types/course.types";
import type { QuestionSession, SessionStatus } from "@/features/sessions/types/session.types";
import { LABELS, ROUTES, SESSION_STATUSES, UI_TEXT } from "@/constants";

export default function StudentPage() {
    const { user } = useAuth();
    const studentId = user?.id ?? "";

    const { data: courses = [], isLoading: isCoursesLoading, isError: isCoursesError } = useCourses();
    const {
        data: enrolledCourses = [],
        isLoading: isEnrollmentsLoading,
        isError: isEnrollmentsError,
    } = useEnrolledCourses(studentId);
    const { data: submissions = [], isLoading: isSubmissionsLoading } = useStudentSubmissions(studentId);

    const enrolledCourseIds = useMemo(() => enrolledCourses.map((course) => course.id), [enrolledCourses]);

    const {
        data: sessions = [],
        isLoading: isSessionsLoading,
        isError: isSessionsError,
    } = useStudentSessions(enrolledCourseIds);

    const availableCourses = useMemo(
        () => courses.filter((course) => course.isActive && !enrolledCourseIds.includes(course.id)),
        [courses, enrolledCourseIds],
    );

    const sessionStats = useMemo(() => {
        const statuses = sessions.map(getSessionStatus);

        return {
            total: sessions.length,
            upcoming: statuses.filter((status) => status === SESSION_STATUSES.SCHEDULED).length,
            active: statuses.filter((status) => status === SESSION_STATUSES.OPEN).length,
            completed: statuses.filter((status) => status === SESSION_STATUSES.COMPLETED).length,
        };
    }, [sessions]);

    const recentSessions = useMemo(
        () =>
            [...sessions]
                .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())
                .slice(0, 5),
        [sessions],
    );

    const isLoading = isCoursesLoading || isEnrollmentsLoading || isSessionsLoading;
    const hasError = isCoursesError || isEnrollmentsError || isSessionsError;

    if (isLoading) {
        return <StudentDashboardLoading />;
    }

    if (hasError) {
        return (
            <div className="mx-auto max-w-7xl">
                <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
                    {UI_TEXT.common.failedToLoadDashboard}
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl space-y-8">
            {/* Welcome */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight">
                    {UI_TEXT.student.dashboard.welcome(user?.name ?? UI_TEXT.student.dashboard.fallbackName)}
                </h1>
                <p className="mt-2 text-gray-500">{UI_TEXT.student.dashboard.subtitle}</p>
            </div>

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                <StatCard
                    title={UI_TEXT.student.dashboard.stats.enrolledCourses}
                    value={enrolledCourses.length}
                    color="indigo"
                />
                <StatCard
                    title={UI_TEXT.student.dashboard.stats.availableCourses}
                    value={availableCourses.length}
                    color="blue"
                />
                <StatCard
                    title={UI_TEXT.student.dashboard.stats.upcomingSessions}
                    value={sessionStats.upcoming}
                    color="purple"
                />
                <StatCard
                    title={UI_TEXT.student.dashboard.stats.activeSessions}
                    value={sessionStats.active}
                    color="green"
                />
                <StatCard
                    title={UI_TEXT.student.dashboard.stats.submittedAnswers}
                    value={submissions.length}
                    color="orange"
                />
            </div>

            {/* Quick Actions */}
            <section>
                <h2 className="mb-4 text-xl font-semibold">{UI_TEXT.student.dashboard.quickActions.title}</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <QuickActionCard
                        title={UI_TEXT.student.dashboard.quickActions.myCourses.title}
                        description={UI_TEXT.student.dashboard.quickActions.myCourses.description}
                        href={ROUTES.student.dashboard}
                        icon="📚"
                    />
                    <QuickActionCard
                        title={UI_TEXT.student.dashboard.quickActions.browseCourses.title}
                        description={UI_TEXT.student.dashboard.quickActions.browseCourses.description}
                        href={ROUTES.student.courses}
                        icon="🔍"
                    />
                    <QuickActionCard
                        title={UI_TEXT.student.dashboard.quickActions.qaSessions.title}
                        description={UI_TEXT.student.dashboard.quickActions.qaSessions.description}
                        href={ROUTES.student.sessions}
                        icon="⏱️"
                    />
                    <QuickActionCard
                        title={UI_TEXT.student.dashboard.quickActions.mySubmissions.title}
                        description={UI_TEXT.student.dashboard.quickActions.mySubmissions.description}
                        href={ROUTES.student.submissions}
                        icon="📝"
                    />
                </div>
            </section>

            {/* Enrolled Courses */}
            <section>
                <div className="mb-4 flex items-center justify-between gap-3">
                    <div>
                        <h2 className="text-xl font-semibold">{UI_TEXT.student.dashboard.myCourses.title}</h2>
                        <p className="mt-1 text-sm text-gray-500">{UI_TEXT.student.dashboard.myCourses.description}</p>
                    </div>
                    <Link
                        to={ROUTES.student.courses}
                        className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                    >
                        {UI_TEXT.student.dashboard.myCourses.browse}
                    </Link>
                </div>

                {enrolledCourses.length === 0 ? (
                    <EmptyState
                        title={UI_TEXT.student.dashboard.emptyEnrolled.title}
                        description={UI_TEXT.student.dashboard.emptyEnrolled.description}
                        actionLabel={UI_TEXT.student.dashboard.emptyEnrolled.action}
                        actionHref={ROUTES.student.courses}
                    />
                ) : (
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {enrolledCourses.slice(0, 6).map((course) => (
                            <StudentCourseCard key={course.id} course={course} />
                        ))}
                    </div>
                )}
            </section>

            {/* Upcoming and Active Sessions */}
            <section>
                <div className="mb-4 flex items-center justify-between gap-3">
                    <div>
                        <h2 className="text-xl font-semibold">{UI_TEXT.student.dashboard.sessions.title}</h2>
                        <p className="mt-1 text-sm text-gray-500">{UI_TEXT.student.dashboard.sessions.description}</p>
                    </div>
                    <Link
                        to={ROUTES.student.sessions}
                        className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                    >
                        {UI_TEXT.student.dashboard.sessions.viewAll}
                    </Link>
                </div>

                {recentSessions.length === 0 ? (
                    <EmptyState
                        title={UI_TEXT.student.dashboard.emptySessions.title}
                        description={UI_TEXT.student.dashboard.emptySessions.description}
                    />
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {recentSessions.map((session) => {
                            const course = courses.find((item) => item.id === session.courseId);

                            return (
                                <StudentSessionCard
                                    key={session.id}
                                    session={session}
                                    courseTitle={course?.title ?? UI_TEXT.common.unknownCourse}
                                />
                            );
                        })}
                    </div>
                )}
            </section>

            {/* Available Courses */}
            <section>
                <div className="mb-4 flex items-center justify-between gap-3">
                    <div>
                        <h2 className="text-xl font-semibold">{UI_TEXT.student.dashboard.discover.title}</h2>
                        <p className="mt-1 text-sm text-gray-500">{UI_TEXT.student.dashboard.discover.description}</p>
                    </div>
                    <Link
                        to={ROUTES.student.courses}
                        className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                    >
                        {UI_TEXT.student.dashboard.discover.viewCatalog}
                    </Link>
                </div>

                {availableCourses.length === 0 ? (
                    <EmptyState
                        title={UI_TEXT.student.dashboard.emptyAvailable.title}
                        description={UI_TEXT.student.dashboard.emptyAvailable.description}
                    />
                ) : (
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {availableCourses.slice(0, 3).map((course) => (
                            <StudentCourseCard key={course.id} course={course} showEnrollLink />
                        ))}
                    </div>
                )}
            </section>

            {/* Submission Summary */}
            <section>
                <div className="mb-4 flex items-center justify-between gap-3">
                    <div>
                        <h2 className="text-xl font-semibold">{UI_TEXT.student.dashboard.submissions.title}</h2>
                        <p className="mt-1 text-sm text-gray-500">
                            {UI_TEXT.student.dashboard.submissions.description}
                        </p>
                    </div>
                    <Link
                        to={ROUTES.student.submissions}
                        className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                    >
                        {UI_TEXT.student.dashboard.submissions.viewHistory}
                    </Link>
                </div>

                {isSubmissionsLoading ? (
                    <div className="h-24 animate-pulse rounded-xl bg-gray-100" />
                ) : submissions.length === 0 ? (
                    <EmptyState
                        title={UI_TEXT.student.dashboard.emptySubmissions.title}
                        description={UI_TEXT.student.dashboard.emptySubmissions.description}
                    />
                ) : (
                    <div className="rounded-2xl border bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">{UI_TEXT.student.dashboard.totalSubmitted}</p>
                                <p className="mt-1 text-3xl font-bold">{submissions.length}</p>
                            </div>
                            <Link
                                to={ROUTES.student.submissions}
                                className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-gray-50"
                            >
                                {UI_TEXT.student.dashboard.viewSubmissions}
                            </Link>
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
}

/* -------------------------------- */
/* Student Course Card             */
/* -------------------------------- */

interface StudentCourseCardProps {
    course: Course;
    showEnrollLink?: boolean;
}

function StudentCourseCard({ course, showEnrollLink = false }: StudentCourseCardProps) {
    return (
        <div className="flex flex-col rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold">{course.title}</h3>
                <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${course.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}
                >
                    {course.isActive ? LABELS.courseStatus.active : LABELS.courseStatus.inactive}
                </span>
            </div>

            <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-600">{course.description}</p>

            <div className="mt-5 flex gap-2">
                <Link
                    to={ROUTES.student.courses}
                    className="flex-1 rounded-lg border px-4 py-2 text-center text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    {UI_TEXT.student.dashboard.courseCard.viewCourse}
                </Link>

                {showEnrollLink && (
                    <Link
                        to={ROUTES.student.courses}
                        className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-medium text-white hover:bg-indigo-700"
                    >
                        {UI_TEXT.student.dashboard.courseCard.enroll}
                    </Link>
                )}
            </div>
        </div>
    );
}

/* -------------------------------- */
/* Student Session Card            */
/* -------------------------------- */

interface StudentSessionCardProps {
    session: QuestionSession;
    courseTitle: string;
}

function StudentSessionCard({ session, courseTitle }: StudentSessionCardProps) {
    const status = getSessionStatus(session);
    const scheduledAt = new Date(session.scheduledAt);

    const statusClasses = {
        SCHEDULED: "bg-blue-100 text-blue-700",
        OPEN: "bg-green-100 text-green-700",
        COMPLETED: "bg-gray-100 text-gray-700",
        CANCELLED: "bg-red-100 text-red-700",
    };

    return (
        <div className="rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-indigo-600">{courseTitle}</p>
                    <h3 className="mt-1 font-semibold">{scheduledAt.toLocaleDateString()}</h3>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusClasses[status]}`}>
                    {LABELS.sessionStatus[status]}
                </span>
            </div>

            <p className="mt-3 text-sm text-gray-600">
                {scheduledAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </p>

            <Link
                to={ROUTES.sessionDetails(session.id)}
                className="mt-4 block rounded-lg border border-indigo-200 px-4 py-2 text-center text-sm font-medium text-indigo-700 hover:bg-indigo-50"
            >
                {status === SESSION_STATUSES.OPEN
                    ? UI_TEXT.student.dashboard.sessionCard.join
                    : status === SESSION_STATUSES.COMPLETED
                      ? UI_TEXT.student.dashboard.sessionCard.view
                      : UI_TEXT.student.dashboard.sessionCard.viewDetails}
            </Link>
        </div>
    );
}

/* -------------------------------- */
/* Statistics Card                 */
/* -------------------------------- */

interface StatCardProps {
    title: string;
    value: number;
    color: "indigo" | "blue" | "purple" | "green" | "orange";
}

function StatCard({ title, value, color }: StatCardProps) {
    const colorClasses = {
        indigo: "border-indigo-200 bg-indigo-50 text-indigo-700",
        blue: "border-blue-200 bg-blue-50 text-blue-700",
        purple: "border-purple-200 bg-purple-50 text-purple-700",
        green: "border-green-200 bg-green-50 text-green-700",
        orange: "border-orange-200 bg-orange-50 text-orange-700",
    };

    return (
        <div className={`rounded-xl border p-4 ${colorClasses[color]}`}>
            <p className="text-sm font-medium opacity-80">{title}</p>
            <p className="mt-2 text-3xl font-bold">{value}</p>
        </div>
    );
}

/* -------------------------------- */
/* Quick Action Card               */
/* -------------------------------- */

interface QuickActionCardProps {
    title: string;
    description: string;
    href: string;
    icon: string;
}

function QuickActionCard({ title, description, href, icon }: QuickActionCardProps) {
    return (
        <Link
            to={href}
            className="rounded-xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
            <div className="text-2xl">{icon}</div>
            <h3 className="mt-3 font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-gray-500">{description}</p>
        </Link>
    );
}

/* -------------------------------- */
/* Empty State                    */
/* -------------------------------- */

interface EmptyStateProps {
    title: string;
    description: string;
    actionLabel?: string;
    actionHref?: string;
}

function EmptyState({ title, description, actionLabel, actionHref }: EmptyStateProps) {
    return (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
            <h3 className="font-semibold text-gray-800">{title}</h3>
            <p className="mt-2 text-sm text-gray-500">{description}</p>
            {actionLabel && actionHref && (
                <Link
                    to={actionHref}
                    className="mt-4 inline-flex rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                >
                    {actionLabel}
                </Link>
            )}
        </div>
    );
}

/* -------------------------------- */
/* Loading State                  */
/* -------------------------------- */

function StudentDashboardLoading() {
    return (
        <div className="mx-auto max-w-7xl space-y-8">
            <div className="h-10 w-72 animate-pulse rounded bg-gray-200" />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                {Array.from({ length: 5 }).map((_, index) => (
                    <div key={index} className="h-28 animate-pulse rounded-xl bg-gray-200" />
                ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="h-32 animate-pulse rounded-xl bg-gray-200" />
                ))}
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <div key={index} className="h-48 animate-pulse rounded-2xl bg-gray-200" />
                ))}
            </div>
        </div>
    );
}

/* -------------------------------- */
/* Helpers                        */
/* -------------------------------- */

function getSessionStatus(session: QuestionSession): SessionStatus {
    if (session.status === SESSION_STATUSES.CANCELLED) return SESSION_STATUSES.CANCELLED;

    const now = new Date();
    const scheduledAt = new Date(session.scheduledAt);
    const endsAt = new Date(session.endsAt);

    if (now < scheduledAt) return SESSION_STATUSES.SCHEDULED;
    if (now < endsAt) return SESSION_STATUSES.OPEN;
    return SESSION_STATUSES.COMPLETED;
}
