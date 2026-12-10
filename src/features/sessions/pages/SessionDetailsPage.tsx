import { Link, useParams } from "react-router";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useCourse } from "@/features/courses/hooks/useCourse";
import { useQuestion } from "@/features/questions/hooks/useQuestion";
import { useSession } from "../hooks/useSession";
import { useSessionStatus } from "../hooks/useSessionStatus";
import SessionStatusBadge from "../components/SessionStatusBadge";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import { useEnrolledCourses } from "@/features/enrollments/hooks/useEnrolledCourses";
import { useStudentSessionSubmission } from "@/features/submissions/hooks/useStudentSubmissions";
import { useSessionSubmissions } from "@/features/submissions/hooks/useSessionSubmissions";
import { AnswerSubmissionForm } from "@/features/submissions/components/AnswerSubmissionForm";
import { SessionSubmissionOverview } from "../components/SessionSubmissionOverview";
import type { SessionStatus } from "../types/session.types";
import { LABELS, MESSAGES, QUESTION_TYPES, ROUTES, SESSION_STATUSES, UI_TEXT, USER_ROLES } from "@/constants";
import { useCourseEnrollments } from "@/features/enrollments/hooks/useCourseEnrollments";

export default function SessionDetailsPage() {
    const { sessionId = "" } = useParams();
    const { user, roles } = useAuth();

    const userId = user?.id ?? "";

    const { data: session, isLoading: isSessionLoading, isError: isSessionError } = useSession(sessionId);
    const { data: course, isLoading: isCourseLoading } = useCourse(session?.courseId ?? "");
    const isInstructor = roles.includes(USER_ROLES.INSTRUCTOR);
    const isStudent = roles.includes(USER_ROLES.STUDENT);
    const { data: enrolledCourses = [], isLoading: isEnrollmentLoading } = useEnrolledCourses(isStudent ? userId : "");

    const isInstructorOwner = Boolean(session && session.instructorId === userId);
    const isEnrolled = Boolean(session && enrolledCourses.some((course) => course.id === session.courseId));

    const canAccessSession = isInstructorOwner || (isStudent && isEnrolled);

    const sessionStatus = useSessionStatus(session);

    const canViewQuestion = Boolean(
        session &&
        canAccessSession &&
        session.status !== SESSION_STATUSES.CANCELLED &&
        (isInstructorOwner || sessionStatus.status !== SESSION_STATUSES.SCHEDULED),
    );

    const {
        data: question,
        isLoading: isQuestionLoading,
        isError: isQuestionError,
    } = useQuestion(session?.questionId ?? "", canViewQuestion);

    const { data: existingSubmission, isLoading: isSubmissionLoading } = useStudentSessionSubmission(isStudent ? userId : "", sessionId);
    const { data: sessionSubmissions = [] } = useSessionSubmissions(isInstructorOwner ? sessionId : "");

    const { data: courseEnrollments = [], isLoading: isEnrollmentsLoading } = useCourseEnrollments(
        session?.courseId ?? "",
        isInstructorOwner,
    );

    const isPageLoading =
        isSessionLoading ||
        (Boolean(session) && isCourseLoading) ||
        (isStudent && isEnrollmentLoading) ||
        (isInstructorOwner && (isEnrollmentsLoading || isSubmissionLoading));

    if (isPageLoading) {
        return <SessionDetailsLoading />;
    }

    if (isSessionError || !session) {
        return (
            <PageContainer>
                <ErrorState title={MESSAGES.session.notFoundTitle} description={MESSAGES.session.notFoundDescription} />
            </PageContainer>
        );
    }

    if (!user) {
        return (
            <PageContainer>
                <ErrorState
                    title={MESSAGES.session.authRequiredTitle}
                    description={MESSAGES.session.authRequiredDescription}
                />
            </PageContainer>
        );
    }

    if (!canAccessSession) {
        return (
            <PageContainer>
                <ErrorState
                    title={MESSAGES.session.accessDeniedTitle}
                    description={MESSAGES.session.accessDeniedDescription}
                />
            </PageContainer>
        );
    }

    const status = sessionStatus.status as SessionStatus;

    return (
        <PageContainer>
            <PageBreadcrumb
                items={[
                    {
                        label: UI_TEXT.sidebar.dashboard,
                        to: isInstructor ? ROUTES.instructor.dashboard : ROUTES.student.dashboard,
                    },
                    {
                        label: UI_TEXT.sidebar.sessions,
                        to: isInstructor ? ROUTES.instructor.sessions : ROUTES.student.sessions,
                    },
                    { label: course?.title ?? UI_TEXT.sessions.details.title },
                ]}
            />

            {/* Session Header */}
            <div className="rounded-2xl border bg-white p-6 shadow-sm">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                        <p className="text-sm font-medium text-indigo-600">
                            {course?.title ?? UI_TEXT.sessions.details.courseFallback}
                        </p>
                        <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                            {UI_TEXT.sessions.details.title}
                        </h1>
                        <p className="mt-2 text-sm text-gray-500">{UI_TEXT.sessions.details.subtitle}</p>
                    </div>
                    <SessionStatusBadge status={status} />
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <InfoCard
                        label={UI_TEXT.sessions.details.scheduledDate}
                        value={new Date(session.scheduledAt).toLocaleDateString()}
                    />
                    <InfoCard
                        label={UI_TEXT.sessions.details.startTime}
                        value={new Date(session.scheduledAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                    />
                    <InfoCard
                        label={UI_TEXT.sessions.details.endTime}
                        value={new Date(session.endsAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    />
                </div>

                {/* Countdown */}
                {status === SESSION_STATUSES.SCHEDULED && (
                    <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-5">
                        <h2 className="font-semibold text-blue-900">{UI_TEXT.sessions.details.startsIn}</h2>
                        <p className="mt-2 text-lg font-medium text-blue-700">
                            {formatDuration(sessionStatus.timeUntilStart)}
                        </p>
                    </div>
                )}

                {status === SESSION_STATUSES.OPEN && (
                    <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-5">
                        <h2 className="font-semibold text-green-900">{UI_TEXT.sessions.details.live}</h2>
                        <p className="mt-2 text-lg font-medium text-green-700">
                            {UI_TEXT.sessions.details.timeRemaining(formatDuration(sessionStatus.timeRemaining))}
                        </p>
                    </div>
                )}

                {status === SESSION_STATUSES.COMPLETED && (
                    <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-5">
                        <h2 className="font-semibold text-gray-900">{UI_TEXT.sessions.details.completedTitle}</h2>
                        <p className="mt-1 text-sm text-gray-600">{UI_TEXT.sessions.details.completedDescription}</p>
                    </div>
                )}

                {status === SESSION_STATUSES.CANCELLED && (
                    <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5">
                        <h2 className="font-semibold text-red-900">{UI_TEXT.sessions.details.cancelledTitle}</h2>
                        <p className="mt-1 text-sm text-red-700">{UI_TEXT.sessions.details.cancelledDescription}</p>
                    </div>
                )}
            </div>

            {/* Question Section */}
            {canViewQuestion && (
                <section className="rounded-2xl border bg-white p-6 shadow-sm">
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <h2 className="text-xl font-semibold">{UI_TEXT.sessions.details.questionTitle}</h2>
                    </div>

                    {isQuestionLoading ? (
                        <div className="animate-pulse space-y-3">
                            <div className="h-5 w-1/3 rounded bg-gray-200" />
                            <div className="h-24 rounded bg-gray-200" />
                        </div>
                    ) : isQuestionError || !question ? (
                        <p className="text-sm text-red-600">{UI_TEXT.sessions.details.questionUnavailable}</p>
                    ) : (
                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
                                    {LABELS.questionType[question.type]}
                                </span>
                            </div>
                            <h3 className="text-lg font-semibold">{question.title}</h3>
                            <div className="rounded-xl bg-gray-50 p-5">
                                <p className="whitespace-pre-wrap leading-7 text-gray-700">{question.content}</p>
                            </div>
                        </div>
                    )}
                </section>
            )}

            {/* Student Submission Section */}
            {isStudent && isEnrolled && (
                <section className="rounded-2xl border bg-white p-6 shadow-sm">
                    <h2 className="mb-4 text-xl font-semibold">{UI_TEXT.sessions.details.yourSubmission}</h2>

                    {status === SESSION_STATUSES.CANCELLED ? (
                        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
                            {UI_TEXT.sessions.details.submissionCancelled}
                        </div>
                    ) : isSubmissionLoading ? (
                        <p className="text-sm text-gray-500">{UI_TEXT.sessions.details.checkingSubmission}</p>
                    ) : existingSubmission ? (
                        <AnswerSubmissionForm
                            sessionId={session.id}
                            studentId={userId}
                            questionType={question?.type ?? QUESTION_TYPES.SHORT_ANSWER}
                            existingSubmission={existingSubmission}
                        />
                    ) : status === SESSION_STATUSES.OPEN && question ? (
                        <AnswerSubmissionForm sessionId={session.id} studentId={userId} questionType={question.type} />
                    ) : status === SESSION_STATUSES.SCHEDULED ? (
                        <div className="rounded-lg bg-blue-50 p-4">
                            <p className="font-medium text-blue-800">{UI_TEXT.sessions.details.notStartedTitle}</p>
                            <p className="mt-1 text-sm text-blue-700">
                                {UI_TEXT.sessions.details.notStartedDescription}
                            </p>
                        </div>
                    ) : status === SESSION_STATUSES.COMPLETED ? (
                        <div className="rounded-lg bg-gray-50 p-4">
                            <p className="font-medium text-gray-800">
                                {UI_TEXT.sessions.details.completedSubmissionTitle}
                            </p>
                            <p className="mt-1 text-sm text-gray-600">
                                {UI_TEXT.sessions.details.completedSubmissionDescription}
                            </p>
                            <p className="mt-2 text-sm text-gray-600">{UI_TEXT.sessions.details.noSubmission}</p>
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500">{UI_TEXT.sessions.details.unavailable}</p>
                    )}
                </section>
            )}

            {/* Instructor Submission Overview */}
            {isInstructor && isInstructorOwner && (
                <SessionSubmissionOverview submissions={sessionSubmissions} totalStudents={courseEnrollments.length} />
            )}
        </PageContainer>
    );
}

/* ----------------------------- */
/* Shared Components           */
/* ----------------------------- */

function PageContainer({ children }: { children: React.ReactNode }) {
    return <div className="mx-auto max-w-5xl space-y-6">{children}</div>;
}

function InfoCard({ label, value }: { label: string; value: string }) {
    return (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-sm text-gray-500">{label}</p>
            <p className="mt-2 font-semibold text-gray-900">{value}</p>
        </div>
    );
}

function ErrorState({ title, description }: { title: string; description: string }) {
    return (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <h2 className="text-xl font-semibold text-red-800">{title}</h2>
            <p className="mt-2 text-sm text-red-700">{description}</p>
            <Link
                to={ROUTES.home}
                className="mt-5 inline-flex rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
                {UI_TEXT.common.goHome}
            </Link>
        </div>
    );
}

function SessionDetailsLoading() {
    return (
        <PageContainer>
            <div className="h-5 w-40 animate-pulse rounded bg-gray-200" />
            <div className="space-y-4 rounded-2xl border p-6">
                <div className="h-8 w-1/2 animate-pulse rounded bg-gray-200" />
                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="h-20 animate-pulse rounded-xl bg-gray-200" />
                    <div className="h-20 animate-pulse rounded-xl bg-gray-200" />
                    <div className="h-20 animate-pulse rounded-xl bg-gray-200" />
                </div>
            </div>
            <div className="h-48 animate-pulse rounded-2xl bg-gray-200" />
        </PageContainer>
    );
}

/* ----------------------------- */
/* Helpers                     */
/* ----------------------------- */

function formatDuration(milliseconds: number): string {
    const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (days > 0) return `${days}d ${hours}h ${minutes}m`;
    if (hours > 0) return `${hours}h ${minutes}m ${seconds}s`;
    if (minutes > 0) return `${minutes}m ${seconds}s`;
    return `${seconds}s`;
}
