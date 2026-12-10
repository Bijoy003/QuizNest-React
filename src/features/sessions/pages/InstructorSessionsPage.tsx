import { Link } from "react-router";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useInstructorCourses } from "@/features/courses/hooks/useInstructorCourses";
import { useInstructorSessions } from "../hooks/useSessions";
import { useCancelSession } from "../hooks/useCancelSession";
import SessionStatusBadge from "../components/SessionStatusBadge";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import type { QuestionSession, SessionFilter, SessionStatus } from "../types/session.types";
import { FILTERS, LABELS, MESSAGES, ROUTES, SESSION_FILTERS, SESSION_STATUSES, UI_TEXT } from "@/constants";

export default function InstructorSessionsPage() {
    const { user } = useAuth();
    const instructorId = user?.id ?? "";
    const [filter, setFilter] = useState<SessionFilter>(FILTERS.ALL);
    const [now, setNow] = useState(() => Date.now());

    const {
        data: courses = [],
        isLoading: isCoursesLoading,
        isError: isCoursesError,
    } = useInstructorCourses(instructorId);
    const {
        data: sessions = [],
        isLoading: isSessionsLoading,
        isError: isSessionsError,
    } = useInstructorSessions(instructorId);
    const cancelSession = useCancelSession();

    useEffect(() => {
        const intervalId = window.setInterval(() => setNow(Date.now()), 1000);
        return () => window.clearInterval(intervalId);
    }, []);

    const courseTitles = useMemo(
        () => Object.fromEntries(courses.map((course) => [course.id, course.title])),
        [courses],
    );

    const sessionStatuses = useMemo(
        () => Object.fromEntries(sessions.map((session) => [session.id, getCurrentStatus(session, now)])),
        [sessions, now],
    );

    const filteredSessions = useMemo(() => {
        return sessions
            .filter((session) => filter === FILTERS.ALL || sessionStatuses[session.id] === filter)
            .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
    }, [sessions, filter, sessionStatuses]);

    const stats = useMemo(() => {
        const statuses = sessions.map((session) => sessionStatuses[session.id]);

        return {
            total: sessions.length,
            scheduled: statuses.filter((status) => status === SESSION_STATUSES.SCHEDULED).length,
            open: statuses.filter((status) => status === SESSION_STATUSES.OPEN).length,
            completed: statuses.filter((status) => status === SESSION_STATUSES.COMPLETED).length,
            cancelled: statuses.filter((status) => status === SESSION_STATUSES.CANCELLED).length,
        };
    }, [sessions, sessionStatuses]);

    const handleCancelSession = (session: QuestionSession) => {
        const confirmed = window.confirm(MESSAGES.session.cancelConfirm);
        if (confirmed) cancelSession.mutate({ id: session.id, instructorId, courseId: session.courseId });
    };

    if (isCoursesLoading || isSessionsLoading) {
        return <InstructorSessionsLoading />;
    }

    if (isCoursesError || isSessionsError) {
        return (
            <PageContainer>
                <ErrorState
                    title={UI_TEXT.sessions.instructorList.failedTitle}
                    description={UI_TEXT.sessions.instructorList.failedDescription}
                />
            </PageContainer>
        );
    }

    return (
        <PageContainer>
            <PageBreadcrumb
                items={[
                    { label: UI_TEXT.sidebar.dashboard, to: ROUTES.instructor.dashboard },
                    { label: UI_TEXT.sidebar.sessions },
                ]}
            />

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{UI_TEXT.sessions.instructorList.title}</h1>
                    <p className="mt-2 text-gray-500">{UI_TEXT.sessions.instructorList.subtitle}</p>
                </div>

                <Link
                    to={ROUTES.instructor.newSession}
                    className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700"
                >
                    {UI_TEXT.sessions.instructorList.schedule}
                </Link>
            </div>

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                <SessionStatCard
                    title={UI_TEXT.sessions.instructorList.stats.total}
                    value={stats.total}
                    color="indigo"
                />
                <SessionStatCard
                    title={UI_TEXT.sessions.instructorList.stats.scheduled}
                    value={stats.scheduled}
                    color="blue"
                />
                <SessionStatCard title={UI_TEXT.sessions.instructorList.stats.open} value={stats.open} color="green" />
                <SessionStatCard
                    title={UI_TEXT.sessions.instructorList.stats.completed}
                    value={stats.completed}
                    color="gray"
                />
                <SessionStatCard
                    title={UI_TEXT.sessions.instructorList.stats.cancelled}
                    value={stats.cancelled}
                    color="red"
                />
            </div>

            {/* Filters */}
            <section className="space-y-3">
                <h2 className="text-lg font-semibold">{UI_TEXT.sessions.instructorList.filterTitle}</h2>
                <div className="flex flex-wrap gap-2">
                    {SESSION_FILTERS.map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${filter === status ? "border-indigo-600 bg-indigo-600 text-white" : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"}`}
                        >
                            {status === FILTERS.ALL
                                ? UI_TEXT.sessions.instructorList.all
                                : LABELS.sessionStatus[status]}
                        </button>
                    ))}
                </div>
            </section>

            {/* Session List */}
            <section>
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-xl font-semibold">
                        {filter === FILTERS.ALL
                            ? UI_TEXT.sessions.instructorList.all
                            : UI_TEXT.sessions.instructorList.filteredHeading(LABELS.sessionStatus[filter])}
                    </h2>
                    <span className="text-sm text-gray-500">
                        {UI_TEXT.sessions.instructorList.count(filteredSessions.length)}
                    </span>
                </div>

                {filteredSessions.length === 0 ? (
                    <EmptyState
                        title={UI_TEXT.sessions.instructorList.emptyTitle}
                        description={
                            filter === FILTERS.ALL
                                ? UI_TEXT.sessions.instructorList.emptyDescription
                                : UI_TEXT.sessions.instructorList.emptyFilteredDescription(
                                      LABELS.sessionStatus[filter].toLowerCase(),
                                  )
                        }
                        actionLabel={filter === FILTERS.ALL ? UI_TEXT.sessions.instructorList.emptyAction : undefined}
                        actionHref={filter === FILTERS.ALL ? ROUTES.instructor.newSession : undefined}
                    />
                ) : (
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {filteredSessions.map((session) => (
                            <InstructorSessionCard
                                key={session.id}
                                session={session}
                                courseTitle={courseTitles[session.courseId] ?? UI_TEXT.common.unknownCourse}
                                status={sessionStatuses[session.id]}
                                onCancel={handleCancelSession}
                                isCancelling={cancelSession.isPending && cancelSession.variables?.id === session.id}
                            />
                        ))}
                    </div>
                )}
            </section>

            {/* Mutation Error */}
            {cancelSession.isError && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {UI_TEXT.sessions.instructorList.failedToCancel}
                </div>
            )}
        </PageContainer>
    );
}

/* -------------------------------- */
/* Session Card                   */
/* -------------------------------- */

interface InstructorSessionCardProps {
    session: QuestionSession;
    courseTitle: string;
    status: SessionStatus;
    onCancel: (session: QuestionSession) => void;
    isCancelling: boolean;
}

function InstructorSessionCard({ session, courseTitle, status, onCancel, isCancelling }: InstructorSessionCardProps) {
    const scheduledAt = new Date(session.scheduledAt);
    const endsAt = new Date(session.endsAt);

    return (
        <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-indigo-600">{courseTitle}</p>
                    <h3 className="mt-1 text-lg font-semibold text-gray-900">{scheduledAt.toLocaleDateString()}</h3>
                </div>
                <SessionStatusBadge status={status} />
            </div>

            <div className="mt-4 space-y-3 text-sm text-gray-600">
                <SessionInfoRow
                    icon="🕒"
                    label={UI_TEXT.sessions.info.start}
                    value={scheduledAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                />
                <SessionInfoRow
                    icon="🏁"
                    label={UI_TEXT.sessions.info.end}
                    value={endsAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                />
                <SessionInfoRow
                    icon="⏱️"
                    label={UI_TEXT.sessions.info.duration}
                    value={UI_TEXT.sessions.info.oneHour}
                />
            </div>

            {status === SESSION_STATUSES.OPEN && (
                <div className="mt-4 rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-700">
                    {UI_TEXT.sessions.instructorList.active}
                </div>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
                <Link
                    to={ROUTES.sessionDetails(session.id)}
                    className="flex-1 rounded-lg border border-indigo-200 px-4 py-2 text-center text-sm font-medium text-indigo-700 transition hover:bg-indigo-50"
                >
                    {UI_TEXT.sessions.instructorList.viewDetails}
                </Link>

                <Link
                    to={ROUTES.instructor.sessionSubmissions(session.id)}
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-center text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                    {UI_TEXT.sessions.instructorList.viewSubmissions}
                </Link>

                {status === SESSION_STATUSES.SCHEDULED && (
                    <button
                        onClick={() => onCancel(session)}
                        disabled={isCancelling}
                        className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isCancelling ? UI_TEXT.common.cancelling : UI_TEXT.common.cancel}
                    </button>
                )}
            </div>
        </div>
    );
}

/* -------------------------------- */
/* Session Information Row         */
/* -------------------------------- */

function SessionInfoRow({ icon, label, value }: { icon: string; label: string; value: string }) {
    return (
        <div className="flex items-center gap-2">
            <span>{icon}</span>
            <span className="text-gray-500">{label}:</span>
            <span className="font-medium text-gray-800">{value}</span>
        </div>
    );
}

/* -------------------------------- */
/* Statistics Card                */
/* -------------------------------- */

interface SessionStatCardProps {
    title: string;
    value: number;
    color: "indigo" | "blue" | "green" | "gray" | "red";
}

function SessionStatCard({ title, value, color }: SessionStatCardProps) {
    const colorClasses = {
        indigo: "border-indigo-200 bg-indigo-50 text-indigo-700",
        blue: "border-blue-200 bg-blue-50 text-blue-700",
        green: "border-green-200 bg-green-50 text-green-700",
        gray: "border-gray-200 bg-gray-50 text-gray-700",
        red: "border-red-200 bg-red-50 text-red-700",
    };

    return (
        <div className={`rounded-xl border p-4 ${colorClasses[color]}`}>
            <p className="text-sm font-medium opacity-80">{title}</p>
            <p className="mt-2 text-3xl font-bold">{value}</p>
        </div>
    );
}

/* -------------------------------- */
/* Empty State                   */
/* -------------------------------- */

interface EmptyStateProps {
    title: string;
    description: string;
    actionLabel?: string;
    actionHref?: string;
}

function EmptyState({ title, description, actionLabel, actionHref }: EmptyStateProps) {
    return (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-12 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                <span className="text-2xl">📅</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
            <p className="mt-2 text-sm text-gray-500">{description}</p>
            {actionLabel && actionHref && (
                <Link
                    to={actionHref}
                    className="mt-5 inline-flex rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
                >
                    {actionLabel}
                </Link>
            )}
        </div>
    );
}

/* -------------------------------- */
/* Loading State                 */
/* -------------------------------- */

function InstructorSessionsLoading() {
    return (
        <PageContainer>
            <div className="h-10 w-64 animate-pulse rounded bg-gray-200" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {Array.from({ length: 5 }).map((_, index) => (
                    <div key={index} className="h-28 animate-pulse rounded-xl bg-gray-200" />
                ))}
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <div key={index} className="h-56 animate-pulse rounded-2xl bg-gray-200" />
                ))}
            </div>
        </PageContainer>
    );
}

/* -------------------------------- */
/* Error State                   */
/* -------------------------------- */

function ErrorState({ title, description }: { title: string; description: string }) {
    return (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <h2 className="text-xl font-semibold text-red-800">{title}</h2>
            <p className="mt-2 text-sm text-red-700">{description}</p>
        </div>
    );
}

/* -------------------------------- */
/* Page Container                 */
/* -------------------------------- */

function PageContainer({ children }: { children: React.ReactNode }) {
    return <div className="mx-auto max-w-7xl space-y-8">{children}</div>;
}

/* -------------------------------- */
/* Helpers                        */
/* -------------------------------- */

function getCurrentStatus(session: QuestionSession, now: number): SessionStatus {
    if (session.status === SESSION_STATUSES.CANCELLED) return SESSION_STATUSES.CANCELLED;

    const scheduledAt = new Date(session.scheduledAt).getTime();
    const endsAt = new Date(session.endsAt).getTime();

    if (now < scheduledAt) return SESSION_STATUSES.SCHEDULED;
    if (now < endsAt) return SESSION_STATUSES.OPEN;
    return SESSION_STATUSES.COMPLETED;
}
