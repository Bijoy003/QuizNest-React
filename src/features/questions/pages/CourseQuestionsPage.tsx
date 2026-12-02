import { useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useCourse } from "@/features/courses/hooks/useCourse";
import { useQuestions } from "../hooks/useQuestions";
import { useDeleteQuestion } from "../hooks/useDeleteQuestion";
import QuestionSearch from "../components/QuestionSearch";
import QuestionList from "../components/QuestionList";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import type { Question, QuestionTypeFilter } from "../types/question.types";
import { FILTERS, LABELS, MESSAGES, QUESTION_TYPES, ROUTES, UI_TEXT } from "@/constants";

export default function CourseQuestionsPage() {
    const { courseId = "" } = useParams();
    const { user } = useAuth();
    const instructorId = user?.id ?? "";

    const [searchTerm, setSearchTerm] = useState("");
    const [type, setType] = useState<QuestionTypeFilter>(FILTERS.ALL);

    const { data: course, isLoading: courseLoading, isError: courseError } = useCourse(courseId);
    const { data: questions = [], isLoading, isError, error } = useQuestions(courseId);
    const deleteMutation = useDeleteQuestion();

    const filteredQuestions = useMemo(() => {
        const normalizedSearch = searchTerm.trim().toLowerCase();

        return questions.filter((question) => {
            const matchesSearch =
                question.title.toLowerCase().includes(normalizedSearch) ||
                question.content.toLowerCase().includes(normalizedSearch);
            const matchesType = type === FILTERS.ALL || question.type === type;

            return matchesSearch && matchesType;
        });
    }, [questions, searchTerm, type]);

    const handleDelete = (question: Question) => {
        if (!window.confirm(MESSAGES.question.deleteConfirm(question.title))) return;

        deleteMutation.mutate({ id: question.id, instructorId, courseId });
    };

    if (courseLoading || isLoading) return <div className="p-8 text-center">{UI_TEXT.common.loadingQuestions}</div>;
    if (courseError || isError)
        return (
            <div className="p-8 text-center text-red-600">
                {error?.message ?? UI_TEXT.questions.list.failedToLoadCourse}
            </div>
        );
    if (!course) return <div className="p-8 text-center">{MESSAGES.common.courseNotFound}</div>;
    if (course.instructorId !== instructorId)
        return <div className="p-8 text-center text-red-600">{UI_TEXT.questions.list.unauthorized}</div>;

    return (
        <div className="mx-auto max-w-7xl space-y-6">
            <PageBreadcrumb
                items={[
                    { label: UI_TEXT.sidebar.dashboard, to: ROUTES.instructor.dashboard },
                    { label: UI_TEXT.sidebar.myCourses, to: ROUTES.instructor.courses },
                    { label: course.title },
                ]}
            />

            <div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold">{course.title}</h1>
                        <p className="mt-1 text-gray-500">{UI_TEXT.questions.list.subtitle}</p>
                    </div>

                    <Link
                        to={ROUTES.instructor.newQuestion(courseId)}
                        className="rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700"
                    >
                        {UI_TEXT.questions.list.add}
                    </Link>
                </div>
            </div>

            <div className="flex flex-wrap gap-4">
                <div className="rounded-xl border border-gray-200 bg-white px-5 py-4">
                    <p className="text-sm text-gray-500">{UI_TEXT.questions.list.total}</p>
                    <p className="mt-1 text-2xl font-bold">{questions.length}</p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-white px-5 py-4">
                    <p className="text-sm text-gray-500">{LABELS.questionType.SHORT_ANSWER}</p>
                    <p className="mt-1 text-2xl font-bold">
                        {questions.filter((question) => question.type === QUESTION_TYPES.SHORT_ANSWER).length}
                    </p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-white px-5 py-4">
                    <p className="text-sm text-gray-500">{LABELS.questionType.LONG_ANSWER}</p>
                    <p className="mt-1 text-2xl font-bold">
                        {questions.filter((question) => question.type === QUESTION_TYPES.LONG_ANSWER).length}
                    </p>
                </div>
            </div>

            <QuestionSearch searchTerm={searchTerm} type={type} onSearchChange={setSearchTerm} onTypeChange={setType} />

            <QuestionList questions={filteredQuestions} onDelete={handleDelete} />

            {deleteMutation.isPending && <p className="text-sm text-gray-500">{UI_TEXT.common.deletingQuestion}</p>}
            {deleteMutation.isError && <p className="text-sm text-red-600">{deleteMutation.error.message}</p>}
        </div>
    );
}
