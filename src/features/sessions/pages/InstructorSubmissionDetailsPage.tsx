import { Link, useParams } from "react-router";
import { useAuth } from "@/features/auth/hooks/useAuth";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import { useSession } from "../hooks/useSession";
import { useSessionSubmissions } from "@/features/submissions/hooks/useSessionSubmissions";
import { useCourse } from "@/features/courses/hooks/useCourse";
import { useQuestion } from "@/features/questions/hooks/useQuestion";
import { SubmissionDetails } from "@/features/submissions/components/SubmissionDetails";
import { ROUTES, UI_TEXT } from "@/constants";

export default function InstructorSubmissionDetailsPage() {
    const { sessionId, submissionId } = useParams();
    const { user } = useAuth();

    const { data: session, isLoading: isSessionLoading } = useSession(sessionId ?? "");
    const { data: submissions = [], isLoading: isSubmissionsLoading } = useSessionSubmissions(sessionId ?? "");
    const submission = submissions.find((item) => item.id === submissionId);

    const { data: course, isLoading: isCourseLoading } = useCourse(session?.courseId ?? "");
    const { data: question, isLoading: isQuestionLoading } = useQuestion(session?.questionId ?? "", !!session);

    const isLoading = isSessionLoading || isSubmissionsLoading || isCourseLoading || isQuestionLoading;
    const isAuthorized = !!session && session.instructorId === user?.id;

    if (isLoading) {
        return <ReviewLoading />;
    }

    if (!session || !submission || !isAuthorized) {
        return (
            <div className="mx-auto max-w-3xl rounded-xl border bg-white p-8 text-center">
                <h1 className="text-xl font-semibold text-gray-900">
                    {UI_TEXT.sessions.submissionDetailsPage.notFoundTitle}
                </h1>
                <p className="mt-2 text-gray-500">{UI_TEXT.sessions.submissionDetailsPage.notFoundDescription}</p>
                <Link
                    to={ROUTES.instructor.sessionSubmissions(sessionId ?? "")}
                    className="mt-5 inline-block text-indigo-600 hover:text-indigo-800"
                >
                    {UI_TEXT.sessions.submissionDetailsPage.backToSubmissions}
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-4xl">
            <PageBreadcrumb
                items={[
                    { label: UI_TEXT.sidebar.dashboard, to: ROUTES.instructor.dashboard },
                    { label: UI_TEXT.sidebar.sessions, to: ROUTES.instructor.sessions },
                    { label: course?.title ?? UI_TEXT.sessions.details.title, to: ROUTES.sessionDetails(session.id) },
                    {
                        label: UI_TEXT.sessions.submissionsPage.title,
                        to: ROUTES.instructor.sessionSubmissions(session.id),
                    },
                    { label: UI_TEXT.sessions.submissionDetailsPage.title },
                ]}
            />

            <div>
                <h1 className="text-3xl font-bold text-gray-900">{UI_TEXT.sessions.submissionDetailsPage.title}</h1>

                <p className="mt-2 text-gray-600">{UI_TEXT.sessions.submissionDetailsPage.subtitle}</p>
            </div>

            <div className="mt-8">
                <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <h2 className="font-semibold text-gray-900">
                        {UI_TEXT.sessions.submissionDetailsPage.studentInfo}
                    </h2>

                    <div className="mt-3">
                        <p className="text-sm text-gray-500">{UI_TEXT.sessions.submissionDetailsPage.studentId}</p>
                        <p className="mt-1 font-medium text-gray-900">{submission.studentId}</p>
                    </div>
                </div>

                <SubmissionDetails
                    submission={submission}
                    courseTitle={course?.title}
                    questionTitle={question?.title}
                    questionContent={question?.content}
                />
            </div>
        </div>
    );
}

function ReviewLoading() {
    return (
        <div className="mx-auto max-w-4xl animate-pulse space-y-5">
            <div className="h-8 w-48 rounded bg-gray-200" />
            <div className="h-32 rounded-xl bg-gray-200" />
            <div className="h-48 rounded-xl bg-gray-200" />
            <div className="h-48 rounded-xl bg-gray-200" />
        </div>
    );
}
