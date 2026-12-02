import { useNavigate, useParams } from "react-router";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useCourse } from "@/features/courses/hooks/useCourse";
import { useCreateQuestion } from "../hooks/useCreateQuestion";
import QuestionForm from "../components/QuestionForm";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import type { QuestionFormValues } from "../schemas/questionSchema";
import { MESSAGES, ROUTES, UI_TEXT } from "@/constants";

export default function CreateQuestionPage() {
    const { courseId = "" } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const instructorId = user?.id ?? "";

    const { data: course, isLoading, isError } = useCourse(courseId);
    const createMutation = useCreateQuestion();

    const handleCreate = (values: QuestionFormValues) => {
        createMutation.mutate(
            {
                request: { ...values, courseId },
                instructorId,
            },
            {
                onSuccess: () => navigate(ROUTES.instructor.courseQuestions(courseId)),
            },
        );
    };

    if (isLoading) return <div className="p-8 text-center">{UI_TEXT.common.loadingCourse}</div>;
    if (isError || !course) return <div className="p-8 text-center text-red-600">{MESSAGES.common.courseNotFound}</div>;
    if (course.instructorId !== instructorId)
        return <div className="p-8 text-center text-red-600">{UI_TEXT.questions.create.unauthorized}</div>;

    return (
        <div className="mx-auto max-w-2xl">
            <PageBreadcrumb
                items={[
                    { label: UI_TEXT.sidebar.dashboard, to: ROUTES.instructor.dashboard },
                    { label: UI_TEXT.sidebar.myCourses, to: ROUTES.instructor.courses },
                    { label: course.title, to: ROUTES.instructor.courseQuestions(courseId) },
                    { label: UI_TEXT.questions.create.title },
                ]}
            />

            <h1 className="mb-2 text-3xl font-bold">{UI_TEXT.questions.create.title}</h1>
            <p className="mb-1 text-gray-500">{course.title}</p>
            <p className="mb-8 text-gray-500">{UI_TEXT.questions.create.subtitle}</p>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <QuestionForm onSubmit={handleCreate} isSubmitting={createMutation.isPending} />

                {createMutation.isError && <p className="mt-4 text-sm text-red-600">{createMutation.error.message}</p>}
            </div>
        </div>
    );
}
