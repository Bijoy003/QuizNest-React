import { useNavigate } from "react-router";
import { useAuth } from "@/features/auth/hooks/useAuth";
import CourseForm from "../components/CourseForm";
import { useCreateCourse } from "../hooks/useCreateCourse";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import { ROUTES, UI_TEXT } from "@/constants";

export default function CreateCoursePage() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const createCourse = useCreateCourse(user?.id ?? "");

    const handleCreate = (values: { title: string; description: string }) => {
        if (!user) return;

        createCourse.mutate(values, {
            onSuccess: () => navigate(ROUTES.instructor.courses),
        });
    };

    return (
        <div className="mx-auto max-w-2xl">
            <PageBreadcrumb
                items={[
                    { label: UI_TEXT.sidebar.dashboard, to: ROUTES.instructor.dashboard },
                    { label: UI_TEXT.sidebar.myCourses, to: ROUTES.instructor.courses },
                    { label: UI_TEXT.courses.create.title },
                ]}
            />

            <h1 className="mb-2 text-3xl font-bold">{UI_TEXT.courses.create.title}</h1>
            <p className="mb-8 text-gray-500">{UI_TEXT.courses.create.subtitle}</p>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <CourseForm onSubmit={handleCreate} isSubmitting={createCourse.isPending} />
                {createCourse.isError && <p className="mt-4 text-sm text-red-600">{createCourse.error.message}</p>}
            </div>
        </div>
    );
}
