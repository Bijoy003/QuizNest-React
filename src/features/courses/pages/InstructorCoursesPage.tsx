import { Link } from "react-router";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useInstructorCourses } from "../hooks/useInstructorCourses";
import { useDeleteCourse } from "../hooks/useDeleteCourse";
import CourseCard from "../components/CourseCard";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import { MESSAGES, ROUTES, UI_TEXT } from "@/constants";

export default function InstructorCoursesPage() {
    const { user } = useAuth();
    const instructorId = user?.id ?? "";

    const { data: courses = [], isLoading, isError, error } = useInstructorCourses(instructorId);
    const deleteCourse = useDeleteCourse();

    const handleDelete = (courseId: string) => {
        if (!window.confirm(MESSAGES.course.deleteConfirm)) return;

        deleteCourse.mutate({ id: courseId, instructorId });
    };

    if (isLoading) return <div className="p-8 text-center">{UI_TEXT.common.loadingCourses}</div>;

    if (isError) return <div className="p-8 text-center text-red-600">{error.message}</div>;

    return (
        <div className="mx-auto max-w-7xl space-y-6">
            <PageBreadcrumb
                items={[
                    { label: UI_TEXT.sidebar.dashboard, to: ROUTES.instructor.dashboard },
                    { label: UI_TEXT.sidebar.myCourses },
                ]}
            />

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">{UI_TEXT.courses.instructorList.title}</h1>
                    <p className="mt-1 text-gray-500">{UI_TEXT.courses.instructorList.subtitle}</p>
                </div>

                <Link
                    to={ROUTES.instructor.newCourse}
                    className="rounded-xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
                >
                    {UI_TEXT.courses.instructorList.create}
                </Link>
            </div>

            {courses.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-gray-300 p-12 text-center">
                    <h2 className="text-xl font-semibold">{UI_TEXT.courses.instructorList.emptyTitle}</h2>
                    <p className="mt-2 text-gray-500">{UI_TEXT.courses.instructorList.emptyDescription}</p>
                    <Link
                        to={ROUTES.instructor.newCourse}
                        className="mt-5 inline-block rounded-xl bg-indigo-600 px-5 py-3 text-white"
                    >
                        {UI_TEXT.courses.instructorList.emptyAction}
                    </Link>
                </div>
            ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {courses.map((course) => (
                        <CourseCard key={course.id} course={course} onDelete={() => handleDelete(course.id)} />
                    ))}
                </div>
            )}

            {deleteCourse.isPending && <p className="text-sm text-gray-500">{UI_TEXT.common.deletingCourse}</p>}
            {deleteCourse.isError && <p className="text-sm text-red-600">{deleteCourse.error.message}</p>}
        </div>
    );
}
