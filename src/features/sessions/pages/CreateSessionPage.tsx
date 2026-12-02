import { useNavigate } from "react-router";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useInstructorCourses } from "@/features/courses/hooks/useInstructorCourses";
import { useCreateSession } from "../hooks/useCreateSession";
import SessionForm from "../components/SessionForm";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import type { SessionFormValues } from "../schemas/sessionSchema";
import { ROUTES, UI_TEXT } from "@/constants";

export default function CreateSessionPage() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const instructorId = user?.id ?? "";

    const { data: courses = [], isLoading, isError } = useInstructorCourses(instructorId);
    const createMutation = useCreateSession();

    const handleCreate = (values: SessionFormValues) => {
        createMutation.mutate(
            {
                request: {
                    courseId: values.courseId,
                    scheduledAt: new Date(values.scheduledAt).toISOString(),
                },
                instructorId,
            },
            {
                onSuccess: () => navigate(ROUTES.instructor.sessions),
            },
        );
    };

    if (isLoading) return <div className="p-8 text-center">{UI_TEXT.common.loadingCourses}</div>;
    if (isError) return <div className="p-8 text-center text-red-600">{UI_TEXT.sessions.create.failed}</div>;

    const activeCourses = courses.filter((course) => course.isActive);

    return (
        <div className="mx-auto max-w-2xl">
            <PageBreadcrumb
                items={[
                    { label: UI_TEXT.sidebar.dashboard, to: ROUTES.instructor.dashboard },
                    { label: UI_TEXT.sidebar.sessions, to: ROUTES.instructor.sessions },
                    { label: UI_TEXT.sessions.create.title },
                ]}
            />

            <h1 className="mb-2 text-3xl font-bold text-gray-900">{UI_TEXT.sessions.create.title}</h1>
            <p className="mb-8 text-gray-500">{UI_TEXT.sessions.create.subtitle}</p>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                {activeCourses.length === 0 ? (
                    <div className="text-center">
                        <p className="font-medium text-gray-900">{UI_TEXT.sessions.create.noActiveTitle}</p>
                        <p className="mt-2 text-sm text-gray-500">{UI_TEXT.sessions.create.noActiveDescription}</p>
                    </div>
                ) : (
                    <SessionForm
                        courses={activeCourses}
                        onSubmit={handleCreate}
                        isSubmitting={createMutation.isPending}
                    />
                )}

                {createMutation.isError && <p className="mt-4 text-sm text-red-600">{createMutation.error.message}</p>}
            </div>
        </div>
    );
}
