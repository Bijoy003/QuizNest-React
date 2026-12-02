import { Link, useParams } from "react-router";
import { useAuth } from "@/features/auth/hooks/useAuth";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import { useStudentSubmissions } from "../hooks/useStudentSubmissions";
import { useCourse } from "@/features/courses/hooks/useCourse";
import { useQuestion } from "@/features/questions/hooks/useQuestion";
import { SubmissionDetails } from "../components/SubmissionDetails";
import { MESSAGES, ROUTES, UI_TEXT } from "@/constants";

export default function SubmissionDetailsPage() {
    const { submissionId } = useParams();
    const { user } = useAuth();
    const studentId = user?.id ?? "";

    const { data: submissions = [], isLoading: isSubmissionsLoading } = useStudentSubmissions(studentId);
    const submission = submissions.find((item) => item.id === submissionId);

    const { data: course, isLoading: isCourseLoading } = useCourse(submission?.courseId ?? "");
    const { data: question, isLoading: isQuestionLoading } = useQuestion(submission?.questionId ?? "", !!submission);

    const isLoading = isSubmissionsLoading || isCourseLoading || isQuestionLoading;
    const isAuthorized = !!submission && submission.studentId === studentId;

    if (isLoading) {
        return <ReviewLoading />;
    }

    if (!submission || !isAuthorized) {
        return (
            <div className="mx-auto max-w-3xl rounded-xl border bg-white p-8 text-center">
                <h1 className="text-xl font-semibold text-gray-900">{MESSAGES.submission.notFoundTitle}</h1>
                <p className="mt-2 text-gray-500">{MESSAGES.submission.notFoundDescription}</p>
                <Link
                    to={ROUTES.student.submissions}
                    className="mt-5 inline-block text-indigo-600 hover:text-indigo-800"
                >
                    {UI_TEXT.submissions.detailsPage.back}
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-4xl">
            <PageBreadcrumb
                items={[
                    { label: UI_TEXT.sidebar.dashboard, to: ROUTES.student.dashboard },
                    { label: UI_TEXT.sidebar.submissions, to: ROUTES.student.submissions },
                    { label: UI_TEXT.submissions.detailsPage.title },
                ]}
            />

            <div>
                <h1 className="text-3xl font-bold text-gray-900">{UI_TEXT.submissions.detailsPage.title}</h1>
                <p className="mt-2 text-gray-600">{UI_TEXT.submissions.detailsPage.subtitle}</p>
            </div>

            <div className="mt-8">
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
