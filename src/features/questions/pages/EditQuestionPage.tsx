import { Link, useNavigate, useParams } from "react-router";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useCourse } from "@/features/courses/hooks/useCourse";
import { useQuestion } from "../hooks/useQuestion";
import { useUpdateQuestion } from "../hooks/useUpdateQuestion";
import QuestionForm from "../components/QuestionForm";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import type { QuestionFormValues } from "../schemas/questionSchema";
import { ROUTES, UI_TEXT } from "@/constants";

export default function EditQuestionPage() {
    const { courseId = "", questionId = "" } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const instructorId = user?.id ?? "";

    const { data: question, isLoading, isError, error } = useQuestion(questionId);
    const { data: course } = useCourse(courseId);
    const updateMutation = useUpdateQuestion();

    const handleUpdate = (values: QuestionFormValues) => {
        updateMutation.mutate(
            {
                id: questionId,
                request: values,
                instructorId,
                courseId,
            },
            {
                onSuccess: () => navigate(ROUTES.instructor.courseQuestions(courseId)),
            },
        );
    };

    if (isLoading) return <div className="p-8 text-center">{UI_TEXT.common.loadingQuestion}</div>;
    if (isError) return <div className="p-8 text-center text-red-600">{error.message}</div>;
    if (!question) return <div className="p-8 text-center">{UI_TEXT.questions.edit.notFound}</div>;
    if (question.courseId !== courseId)
        return <div className="p-8 text-center text-red-600">{UI_TEXT.questions.edit.wrongCourse}</div>;
    if (question.instructorId !== instructorId)
        return <div className="p-8 text-center text-red-600">{UI_TEXT.questions.edit.unauthorized}</div>;

    if (question.isUsed) {
        return (
            <div className="mx-auto max-w-2xl p-8 text-center">
                <h1 className="text-2xl font-bold">{UI_TEXT.questions.edit.title}</h1>
                <p className="mt-3 text-gray-600">{UI_TEXT.questions.card.usedTooltip}</p>
                <Link to={ROUTES.instructor.courseQuestions(courseId)} className="mt-6 inline-block text-indigo-600">
                    {UI_TEXT.common.backToQuestions}
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-2xl">
            <PageBreadcrumb
                items={[
                    { label: UI_TEXT.sidebar.dashboard, to: ROUTES.instructor.dashboard },
                    { label: UI_TEXT.sidebar.myCourses, to: ROUTES.instructor.courses },
                    {
                        label: course?.title ?? UI_TEXT.questions.list.subtitle,
                        to: ROUTES.instructor.courseQuestions(courseId),
                    },
                    { label: UI_TEXT.questions.edit.title },
                ]}
            />

            <h1 className="mb-2 text-3xl font-bold">{UI_TEXT.questions.edit.title}</h1>
            <p className="mb-8 text-gray-500">{UI_TEXT.questions.edit.subtitle}</p>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <QuestionForm
                    initialValues={{ title: question.title, content: question.content, type: question.type }}
                    submitLabel={UI_TEXT.questions.edit.submit}
                    isSubmitting={updateMutation.isPending}
                    onSubmit={handleUpdate}
                />

                {updateMutation.isError && <p className="mt-4 text-sm text-red-600">{updateMutation.error.message}</p>}
            </div>
        </div>
    );
}
