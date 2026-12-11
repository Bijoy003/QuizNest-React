import { useNavigate, useParams } from "react-router";
import { useCourse } from "../hooks/useCourse";
import { useUpdateCourse } from "../hooks/useUpdateCourse";
import CourseForm from "../components/CourseForm";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import { ROUTES, UI_TEXT } from "@/constants";
import type { UpdateCourseRequest } from "../types/course.types";

export default function EditCoursePage() {
    const { id = "" } = useParams();
    const navigate = useNavigate();

    const { data: course, isLoading, isError, error } = useCourse(id);
    const updateCourse = useUpdateCourse();

    if (isLoading) return <div className="p-8 text-center">{UI_TEXT.common.loadingCourse}</div>;
    if (isError) return <div className="p-8 text-center text-red-600">{error.message}</div>;
    if (!course) return <div className="p-8 text-center">{UI_TEXT.courses.edit.notFound}</div>;

    const handleUpdate = (values: { title: string; description: string }) => {
    const changed: UpdateCourseRequest = {};

    if (values.title !== course.title) changed.title = values.title;
    if (values.description !== course.description) changed.description = values.description;

    if (Object.keys(changed).length === 0) {
        navigate(ROUTES.instructor.courses);
        return;
    }

    updateCourse.mutate(
        { id, request: changed },
        { onSuccess: () => navigate(ROUTES.instructor.courses) },
    );
};

    return (
        <div className="mx-auto max-w-2xl">
            <PageBreadcrumb
                items={[
                    { label: UI_TEXT.sidebar.dashboard, to: ROUTES.instructor.dashboard },
                    { label: UI_TEXT.sidebar.myCourses, to: ROUTES.instructor.courses },
                    { label: UI_TEXT.courses.edit.title },
                ]}
            />

            <h1 className="mb-2 text-3xl font-bold">{UI_TEXT.courses.edit.title}</h1>
            <p className="mb-8 text-gray-500">{UI_TEXT.courses.edit.subtitle}</p>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <CourseForm
                    initialValues={{ title: course.title, description: course.description }}
                    submitLabel={UI_TEXT.courses.edit.submit}
                    isSubmitting={updateCourse.isPending}
                    onSubmit={handleUpdate}
                />

                {updateCourse.isError && <p className="mt-4 text-sm text-red-600">{updateCourse.error.message}</p>}
            </div>
        </div>
    );
}
