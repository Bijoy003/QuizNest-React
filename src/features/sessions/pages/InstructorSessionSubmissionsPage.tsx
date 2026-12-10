import { Link, useParams } from "react-router";
import { useMemo, useState } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useSession } from "../hooks/useSession";
import { useSessionSubmissions } from "@/features/submissions/hooks/useSessionSubmissions";
import { useCourse } from "@/features/courses/hooks/useCourse";
import { SessionSubmissionOverview } from "../components/SessionSubmissionOverview";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import { SubmissionStatusBadge } from "@/features/submissions/components/SubmissionStatusBadge";
import type { SessionSubmission } from "@/features/submissions/types/submission.types";
import { ROUTES, UI_TEXT } from "@/constants";
import { useCourseEnrollments } from "@/features/enrollments/hooks/useCourseEnrollments";

export default function InstructorSessionSubmissionsPage() {
    const { sessionId } = useParams();
    const { user } = useAuth();

    const { data: session, isLoading: isSessionLoading } = useSession(sessionId ?? "");
    const { data: submissions = [], isLoading: isSubmissionsLoading } = useSessionSubmissions(sessionId ?? "");
    const { data: course, isLoading: isCourseLoading } = useCourse(session?.courseId ?? "");

    const [searchTerm, setSearchTerm] = useState("");

    const { data: enrollments = [], isLoading: isEnrollmentsLoading } = useCourseEnrollments(session?.courseId ?? "");

    const isLoading = isSessionLoading || isSubmissionsLoading || isCourseLoading || isEnrollmentsLoading;

    const isAuthorized = !!session && session.instructorId === user?.id;

    const filteredSubmissions = useMemo(() => {
        return submissions.filter((submission) =>
            submission.studentId.toLowerCase().includes(searchTerm.toLowerCase()),
        );
    }, [submissions, searchTerm]);
    

    if (isLoading) {
        return <PageLoading />;
    }

    if (!session || !isAuthorized) {
        return (
            <div className="mx-auto max-w-3xl rounded-xl border bg-white p-8 text-center">
                <h1 className="text-xl font-semibold text-gray-900">
                    {UI_TEXT.sessions.submissionsPage.accessDeniedTitle}
                </h1>
                <p className="mt-2 text-gray-500">{UI_TEXT.sessions.submissionsPage.accessDeniedDescription}</p>
                <Link
                    to={ROUTES.instructor.sessions}
                    className="mt-5 inline-block text-indigo-600 hover:text-indigo-800"
                >
                    {UI_TEXT.sessions.submissionsPage.backToSessions}
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl">
            <PageBreadcrumb
                items={[
                    { label: UI_TEXT.sidebar.dashboard, to: ROUTES.instructor.dashboard },
                    { label: UI_TEXT.sidebar.sessions, to: ROUTES.instructor.sessions },
                    { label: course?.title ?? UI_TEXT.sessions.details.title, to: ROUTES.sessionDetails(session.id) },
                    { label: UI_TEXT.sessions.submissionsPage.title },
                ]}
            />

            <div className="mt-5">
                <h1 className="text-3xl font-bold text-gray-900">{UI_TEXT.sessions.submissionsPage.title}</h1>
                <p className="mt-2 text-gray-600">{course?.title ?? UI_TEXT.common.unknownCourse}</p>
            </div>

            <div className="mt-8">
                <SessionSubmissionOverview submissions={submissions} totalStudents={enrollments.length} />
            </div>

            <div className="mt-8 rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="border-b border-gray-200 p-5">
                    <h2 className="text-lg font-semibold text-gray-900">
                        {UI_TEXT.sessions.submissionsPage.studentSubmissions}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        {UI_TEXT.sessions.submissionsPage.submissionCount(submissions.length)}
                    </p>

                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        placeholder={UI_TEXT.sessions.submissionsPage.searchPlaceholder}
                        className="mt-4 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 sm:max-w-md"
                    />
                </div>

                {filteredSubmissions.length === 0 ? (
                    <div className="p-10 text-center">
                        <p className="font-medium text-gray-900">{UI_TEXT.sessions.submissionsPage.emptyTitle}</p>
                        <p className="mt-1 text-sm text-gray-500">
                            {UI_TEXT.sessions.submissionsPage.emptyDescription}
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {filteredSubmissions.map((submission) => (
                            <InstructorSubmissionRow key={submission.id} submission={submission} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

function InstructorSubmissionRow({ submission }: { submission: SessionSubmission }) {
    return (
        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <p className="font-medium text-gray-900">{submission.studentId}</p>
                <p className="mt-1 text-sm text-gray-500">
                    {UI_TEXT.sessions.submissionsPage.submittedAt(new Date(submission.submittedAt).toLocaleString())}
                </p>
            </div>

            <div className="flex items-center gap-3">
                <SubmissionStatusBadge submitted={true} />

                <Link
                    to={ROUTES.instructor.submissionDetails(submission.sessionId, submission.id)}
                    className="rounded-lg border border-indigo-200 px-3 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50"
                >
                    {UI_TEXT.sessions.submissionsPage.reviewAnswer}
                </Link>
            </div>
        </div>
    );
}

function PageLoading() {
    return (
        <div className="mx-auto max-w-7xl animate-pulse space-y-5">
            <div className="h-8 w-64 rounded bg-gray-200" />
            <div className="h-36 rounded-xl bg-gray-200" />
            <div className="h-64 rounded-xl bg-gray-200" />
        </div>
    );
}
