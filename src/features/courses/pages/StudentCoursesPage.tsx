import { useMemo, useState } from "react";
import { useCoursesPage } from "../hooks/useCourses";
import { useStudentEnrollments } from "@/features/enrollments/hooks/useStudentEnrollments";
import { useEnroll } from "@/features/enrollments/hooks/useEnroll";
import { useAuth } from "@/features/auth/hooks/useAuth";
import StudentCourseCard from "../components/StudentCourseCard";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import { Pagination } from "@/components/helpers/Pagination";
import { ROUTES, UI_TEXT } from "@/constants";

const PAGE_SIZE = 9;

export default function StudentCoursesPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [page, setPage] = useState(1);

    const { user } = useAuth();
    const studentId = user?.id ?? "";

    const { data, isLoading, isError, error } = useCoursesPage(page, PAGE_SIZE, searchTerm);
    const courses = data?.items ?? [];
    const total = data?.total ?? 0;
    const currentPage = data?.page ?? page;
    const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
    const { data: enrollments = [] } = useStudentEnrollments(studentId);
    const enrollMutation = useEnroll();

    const enrolledCourseIds = useMemo(
        () => new Set(enrollments.map((enrollment) => enrollment.courseId)),
        [enrollments],
    );

    const handleEnroll = (courseId: string) => {
        if (!studentId) return;
        enrollMutation.mutate({ courseId, studentId });
    };

    if (isLoading) return <div className="p-8 text-center">{UI_TEXT.common.loadingCourses}</div>;

    if (isError) return <div className="p-8 text-center text-red-600">{error.message}</div>;

    return (
        <div className="mx-auto max-w-7xl space-y-6">
            <PageBreadcrumb
                items={[
                    { label: UI_TEXT.sidebar.dashboard, to: ROUTES.student.dashboard },
                    { label: UI_TEXT.sidebar.browseCourses },
                ]}
            />

            <div>
                <h1 className="text-3xl font-bold">{UI_TEXT.courses.studentList.title}</h1>
                <p className="mt-2 text-gray-500">{UI_TEXT.courses.studentList.subtitle}</p>
            </div>

            <div className="max-w-md">
                <input
                    value={searchTerm}
                    onChange={(event) => {
                        setSearchTerm(event.target.value);
                        setPage(1);
                    }}
                    placeholder={UI_TEXT.courses.studentList.searchPlaceholder}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
            </div>

            {total === 0 ? (
                <div className="rounded-2xl border border-dashed border-gray-300 p-12 text-center">
                    <h2 className="text-xl font-semibold">{UI_TEXT.courses.studentList.emptyTitle}</h2>
                    <p className="mt-2 text-gray-500">{UI_TEXT.courses.studentList.emptyDescription}</p>
                </div>
            ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {courses.map((course) => (
                        <StudentCourseCard
                            key={course.id}
                            course={course}
                            isEnrolled={enrolledCourseIds.has(course.id)}
                            isEnrolling={enrollMutation.isPending && enrollMutation.variables?.courseId === course.id}
                            onEnroll={handleEnroll}
                        />
                    ))}
                </div>
            )}

            <Pagination page={currentPage} pageCount={pageCount} onPageChange={setPage} />

            {enrollMutation.isError && <p className="text-sm text-red-600">{enrollMutation.error.message}</p>}
            {enrollMutation.isSuccess && (
                <p className="text-sm text-green-600">{UI_TEXT.courses.studentList.enrolledSuccess}</p>
            )}
        </div>
    );
}
