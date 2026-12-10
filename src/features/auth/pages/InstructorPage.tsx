import { Link } from "react-router";
import { useMemo } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useInstructorCourses } from "@/features/courses/hooks/useInstructorCourses";
import { useQuestionsByCourses } from "@/features/questions/hooks/useQuestions";
import { useInstructorSessions } from "@/features/sessions/hooks/useSessions";
import type { Course } from "@/features/courses/types/course.types";
import type { QuestionSession, SessionStatus } from "@/features/sessions/types/session.types";
import { LABELS, ROUTES, SESSION_STATUSES, UI_TEXT } from "@/constants";

export default function InstructorPage() {
    const { user } = useAuth();
    const instructorId = user?.id ?? "";

    const { data: courses = [], isLoading: isCoursesLoading } = useInstructorCourses(instructorId);
    const courseIds = useMemo(() => courses.map((course) => course.id), [courses]);
    const questionQueries = useQuestionsByCourses(courseIds);
    const questions = questionQueries.flatMap((query) => query.data ?? []);
    const isQuestionsLoading = questionQueries.some((query) => query.isLoading);
    const { data: sessions = [], isLoading: isSessionsLoading } = useInstructorSessions(instructorId);

    const isLoading = isCoursesLoading || isQuestionsLoading || isSessionsLoading;

    const sessionStats = useMemo(() => {
        const scheduled = sessions.filter((session) => getSessionStatus(session) === SESSION_STATUSES.SCHEDULED);
        const active = sessions.filter((session) => getSessionStatus(session) === SESSION_STATUSES.OPEN);
        const completed = sessions.filter((session) => getSessionStatus(session) === SESSION_STATUSES.COMPLETED);

        return { scheduled, active, completed };
    }, [sessions]);

    const instructorQuestionCount = useMemo(() => {
        const courseIds = new Set(courses.map((course) => course.id));
        return questions.filter((question) => courseIds.has(question.courseId)).length;
    }, [courses, questions]);

    const recentSessions = useMemo(() => {
        return [...sessions]
            .sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime())
            .slice(0, 5);
    }, [sessions]);

    if (isLoading) {
        return <InstructorDashboardLoading />;
    }

    return (
        <div className="mx-auto max-w-7xl">
            {/* Header */}
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                        {UI_TEXT.instructor.dashboard.title}
                    </h1>
                    <p className="mt-2 text-gray-600">
                        {UI_TEXT.instructor.dashboard.welcome(user?.name ?? UI_TEXT.instructor.dashboard.fallbackName)}
                    </p>
                </div>

                <Link
                    to={ROUTES.instructor.newSession}
                    className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                >
                    {UI_TEXT.instructor.dashboard.scheduleSession}
                </Link>
            </div>

            {/* Statistics */}
            <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title={UI_TEXT.instructor.dashboard.stats.courses.title}
                    value={courses.length}
                    description={UI_TEXT.instructor.dashboard.stats.courses.description}
                    icon="📚"
                    color="indigo"
                />

                <StatCard
                    title={UI_TEXT.instructor.dashboard.stats.questions.title}
                    value={instructorQuestionCount}
                    description={UI_TEXT.instructor.dashboard.stats.questions.description}
                    icon="❓"
                    color="blue"
                />

                <StatCard
                    title={UI_TEXT.instructor.dashboard.stats.scheduled.title}
                    value={sessionStats.scheduled.length}
                    description={UI_TEXT.instructor.dashboard.stats.scheduled.description}
                    icon="📅"
                    color="amber"
                />

                <StatCard
                    title={UI_TEXT.instructor.dashboard.stats.active.title}
                    value={sessionStats.active.length}
                    description={UI_TEXT.instructor.dashboard.stats.active.description}
                    icon="🔴"
                    color="green"
                />
            </div>

            {/* Quick Actions */}
            <section className="mb-8">
                <h2 className="mb-4 text-xl font-semibold text-gray-900">
                    {UI_TEXT.instructor.dashboard.quickActions.title}
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <QuickActionCard
                        title={UI_TEXT.instructor.dashboard.quickActions.manageCourses.title}
                        description={UI_TEXT.instructor.dashboard.quickActions.manageCourses.description}
                        icon="📚"
                        to={ROUTES.instructor.courses}
                    />

                    {/* <QuickActionCard
                            title="Question Bank"
                            description="Manage questions for your courses"
                            icon="❓"
                            to="/instructor/questions"
                        /> */}

                    <QuickActionCard
                        title={UI_TEXT.instructor.dashboard.quickActions.qaSessions.title}
                        description={UI_TEXT.instructor.dashboard.quickActions.qaSessions.description}
                        icon="📅"
                        to={ROUTES.instructor.sessions}
                    />

                    {/* <QuickActionCard
                            title="Schedule Session"
                            description="Create a new timed Q&A session"
                            icon="⏱️"
                            to="/instructor/sessions/new"
                        />

                        <QuickActionCard
                            title="Student Submissions"
                            description="Review submissions from your sessions"
                            icon="📝"
                            to="/instructor/sessions"
                        /> */}
                </div>
            </section>

            {/* Courses */}
            <section className="mb-8">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-900">
                        {UI_TEXT.instructor.dashboard.myCourses.title}
                    </h2>

                    <Link
                        to={ROUTES.instructor.courses}
                        className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
                    >
                        {UI_TEXT.instructor.dashboard.myCourses.viewAll}
                    </Link>
                </div>

                {courses.length === 0 ? (
                    <EmptyState
                        title={UI_TEXT.instructor.dashboard.emptyCourses.title}
                        description={UI_TEXT.instructor.dashboard.emptyCourses.description}
                        actionLabel={UI_TEXT.instructor.dashboard.emptyCourses.action}
                        actionTo={ROUTES.instructor.newCourse}
                    />
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {courses.slice(0, 3).map((course) => (
                            <InstructorCourseCard key={course.id} course={course} />
                        ))}
                    </div>
                )}
            </section>

            {/* Session Overview */}
            <section className="mb-8">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-900">
                        {UI_TEXT.instructor.dashboard.recentSessions.title}
                    </h2>

                    <Link
                        to={ROUTES.instructor.sessions}
                        className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
                    >
                        {UI_TEXT.instructor.dashboard.recentSessions.viewAll}
                    </Link>
                </div>

                {recentSessions.length === 0 ? (
                    <EmptyState
                        title={UI_TEXT.instructor.dashboard.emptySessions.title}
                        description={UI_TEXT.instructor.dashboard.emptySessions.description}
                        actionLabel={UI_TEXT.instructor.dashboard.emptySessions.action}
                        actionTo={ROUTES.instructor.newSession}
                    />
                ) : (
                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                        <div className="divide-y divide-gray-200">
                            {recentSessions.map((session) => (
                                <InstructorSessionRow key={session.id} session={session} courses={courses} />
                            ))}
                        </div>
                    </div>
                )}
            </section>

            {/* Session Status Overview */}
            <section>
                <h2 className="mb-4 text-xl font-semibold text-gray-900">
                    {UI_TEXT.instructor.dashboard.sessionOverview.title}
                </h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <SessionOverviewCard
                        title={UI_TEXT.instructor.dashboard.sessionOverview.upcoming.title}
                        count={sessionStats.scheduled.length}
                        description={UI_TEXT.instructor.dashboard.sessionOverview.upcoming.description}
                        color="amber"
                    />

                    <SessionOverviewCard
                        title={UI_TEXT.instructor.dashboard.sessionOverview.active.title}
                        count={sessionStats.active.length}
                        description={UI_TEXT.instructor.dashboard.sessionOverview.active.description}
                        color="green"
                    />

                    <SessionOverviewCard
                        title={UI_TEXT.instructor.dashboard.sessionOverview.completed.title}
                        count={sessionStats.completed.length}
                        description={UI_TEXT.instructor.dashboard.sessionOverview.completed.description}
                        color="gray"
                    />
                </div>
            </section>
        </div>
    );
}

/* -------------------------------------------------------------------------- */
/*                                  Components                                */
/* -------------------------------------------------------------------------- */

interface StatCardProps {
    title: string;
    value: number;
    description: string;
    icon: string;
    color: "indigo" | "blue" | "amber" | "green";
}

function StatCard({ title, value, description, icon, color }: StatCardProps) {
    const colorClasses = {
        indigo: "bg-indigo-50 text-indigo-600",
        blue: "bg-blue-50 text-blue-600",
        amber: "bg-amber-50 text-amber-600",
        green: "bg-green-50 text-green-600",
    };

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500">{title}</p>
                    <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
                    <p className="mt-1 text-sm text-gray-500">{description}</p>
                </div>

                <div className={`flex h-12 w-12 items-center justify-center rounded-lg text-xl ${colorClasses[color]}`}>
                    {icon}
                </div>
            </div>
        </div>
    );
}

interface QuickActionCardProps {
    title: string;
    description: string;
    icon: string;
    to: string;
}

function QuickActionCard({ title, description, icon, to }: QuickActionCardProps) {
    return (
        <Link
            to={to}
            className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
        >
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-xl text-indigo-600 transition group-hover:bg-indigo-100">
                {icon}
            </div>

            <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600">{title}</h3>

            <p className="mt-1 text-sm text-gray-500">{description}</p>
        </Link>
    );
}

function InstructorCourseCard({ course }: { course: Course }) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="mb-3 flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-100 text-xl">📚</div>

                <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        course.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                    }`}
                >
                    {course.isActive ? LABELS.courseStatus.active : LABELS.courseStatus.inactive}
                </span>
            </div>

            <h3 className="break-words font-semibold text-gray-900">{course.title}</h3>

            <p className="mt-2 line-clamp-2 min-h-10 text-sm text-gray-500">
                {course.description || UI_TEXT.instructor.dashboard.courseCard.noDescription}
            </p>

            <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                <span className="text-xs text-gray-500">{UI_TEXT.instructor.dashboard.courseCard.course}</span>

                <Link
                    to={ROUTES.instructor.courseQuestions(course.id)}
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
                >
                    {UI_TEXT.common.manage}
                </Link>
            </div>
        </div>
    );
}

function InstructorSessionRow({ session, courses }: { session: QuestionSession; courses: Course[] }) {
    const course = courses.find((item) => item.id === session.courseId);
    const status = getSessionStatus(session);

    const statusClasses: Record<SessionStatus, string> = {
        SCHEDULED: "bg-amber-100 text-amber-700",
        OPEN: "bg-green-100 text-green-700",
        COMPLETED: "bg-gray-100 text-gray-700",
        CANCELLED: "bg-red-100 text-red-700",
    };

    return (
        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="min-w-0">
                <h3 className="font-medium text-gray-900">{course?.title ?? UI_TEXT.common.unknownCourse}</h3>

                <p className="mt-1 text-sm text-gray-500">{new Date(session.scheduledAt).toLocaleString()}</p>
            </div>

            <div className="flex items-center gap-3">
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusClasses[status]}`}>
                    {LABELS.sessionStatus[status]}
                </span>

                <Link
                    to={ROUTES.sessionDetails(session.id)}
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
                >
                    {UI_TEXT.instructor.dashboard.sessionRow.details}
                </Link>
            </div>
        </div>
    );
}

function SessionOverviewCard({
    title,
    count,
    description,
    color,
}: {
    title: string;
    count: number;
    description: string;
    color: "amber" | "green" | "gray";
}) {
    const colorClasses = {
        amber: "border-amber-200 bg-amber-50",
        green: "border-green-200 bg-green-50",
        gray: "border-gray-200 bg-gray-50",
    };

    return (
        <div className={`rounded-xl border p-5 ${colorClasses[color]}`}>
            <p className="text-sm font-medium text-gray-600">{title}</p>

            <p className="mt-2 text-3xl font-bold text-gray-900">{count}</p>

            <p className="mt-1 text-sm text-gray-500">{description}</p>
        </div>
    );
}

function EmptyState({
    title,
    description,
    actionLabel,
    actionTo,
}: {
    title: string;
    description: string;
    actionLabel: string;
    actionTo: string;
}) {
    return (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-10 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-xl">
                📭
            </div>

            <h3 className="font-semibold text-gray-900">{title}</h3>

            <p className="mt-1 text-sm text-gray-500">{description}</p>

            <Link
                to={actionTo}
                className="mt-4 inline-flex rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
                {actionLabel}
            </Link>
        </div>
    );
}

function InstructorDashboardLoading() {
    return (
        <div className="mx-auto max-w-7xl">
            <div className="mb-8">
                <div className="h-8 w-64 animate-pulse rounded bg-gray-200" />
                <div className="mt-3 h-4 w-96 max-w-full animate-pulse rounded bg-gray-200" />
            </div>

            <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="h-32 animate-pulse rounded-xl bg-gray-200" />
                ))}
            </div>

            <div className="mb-8">
                <div className="mb-4 h-6 w-40 animate-pulse rounded bg-gray-200" />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <div key={index} className="h-32 animate-pulse rounded-xl bg-gray-200" />
                    ))}
                </div>
            </div>

            <div className="mb-8">
                <div className="mb-4 h-6 w-40 animate-pulse rounded bg-gray-200" />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 3 }).map((_, index) => (
                        <div key={index} className="h-48 animate-pulse rounded-xl bg-gray-200" />
                    ))}
                </div>
            </div>
        </div>
    );
}

/* -------------------------------------------------------------------------- */
/*                                  Helpers                                  */
/* -------------------------------------------------------------------------- */

function getSessionStatus(session: QuestionSession): SessionStatus {
    if (session.status === SESSION_STATUSES.CANCELLED) {
        return SESSION_STATUSES.CANCELLED;
    }

    const now = Date.now();
    const start = new Date(session.scheduledAt).getTime();
    const end = new Date(session.endsAt).getTime();

    if (now < start) {
        return SESSION_STATUSES.SCHEDULED;
    }

    if (now >= start && now < end) {
        return SESSION_STATUSES.OPEN;
    }

    return SESSION_STATUSES.COMPLETED;
}
