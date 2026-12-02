import { useMemo, useState } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useCourses } from "@/features/courses/hooks/useCourses";
import { useStudentSubmissions } from "../hooks/useStudentSubmissions";
import { SubmissionList } from "../components/SubmissionList";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import { FILTERS, ROUTES, UI_TEXT } from "@/constants";

export default function StudentSubmissionsPage() {
    const { user } = useAuth();
    const studentId = user?.id ?? "";

    const { data: submissions = [], isLoading: isSubmissionsLoading } = useStudentSubmissions(studentId);
    const { data: courses = [], isLoading: isCoursesLoading } = useCourses();
    const [selectedCourseId, setSelectedCourseId] = useState<string>(FILTERS.ALL);
    const [searchTerm, setSearchTerm] = useState("");

    const isLoading = isSubmissionsLoading || isCoursesLoading;

    const courseTitles = useMemo(() => {
        return Object.fromEntries(courses.map((course) => [course.id, course.title]));
    }, [courses]);

    const filteredSubmissions = useMemo(() => {
        return submissions
            .filter((submission) => selectedCourseId === FILTERS.ALL || submission.courseId === selectedCourseId)
            .filter((submission) => {
                const courseTitle = courseTitles[submission.courseId] ?? "";
                return courseTitle.toLowerCase().includes(searchTerm.toLowerCase());
            })
            .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
    }, [submissions, selectedCourseId, searchTerm, courseTitles]);

    if (isLoading) {
        return <SubmissionHistoryLoading />;
    }

    return (
        <div className="mx-auto max-w-7xl">
            <div className="mb-8">
                <PageBreadcrumb
                    items={[
                        { label: UI_TEXT.sidebar.dashboard, to: ROUTES.student.dashboard },
                        { label: UI_TEXT.sidebar.submissions },
                    ]}
                />

                <h1 className="text-3xl font-bold text-gray-900">{UI_TEXT.submissions.studentList.title}</h1>

                <p className="mt-2 text-gray-600">{UI_TEXT.submissions.studentList.subtitle}</p>
            </div>

            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <SubmissionStat title={UI_TEXT.submissions.studentList.total} value={submissions.length} />

                <SubmissionStat
                    title={UI_TEXT.submissions.studentList.courses}
                    value={new Set(submissions.map((submission) => submission.courseId)).size}
                />

                <SubmissionStat
                    title={UI_TEXT.submissions.studentList.latest}
                    value={
                        submissions.length > 0
                            ? new Date(submissions[0].submittedAt).toLocaleDateString()
                            : UI_TEXT.submissions.studentList.emptyValue
                    }
                />
            </div>

            <div className="mb-6 flex flex-col gap-4 sm:flex-row">
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder={UI_TEXT.submissions.studentList.searchPlaceholder}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />

                <select
                    value={selectedCourseId}
                    onChange={(event) => setSelectedCourseId(event.target.value)}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 sm:w-64"
                >
                    <option value={FILTERS.ALL}>{UI_TEXT.submissions.studentList.allCourses}</option>
                    {courses.map((course) => (
                        <option key={course.id} value={course.id}>
                            {course.title}
                        </option>
                    ))}
                </select>
            </div>

            <SubmissionList submissions={filteredSubmissions} courseTitles={courseTitles} />
        </div>
    );
}

function SubmissionStat({ title, value }: { title: string; value: string | number }) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">{title}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
        </div>
    );
}

function SubmissionHistoryLoading() {
    return (
        <div className="mx-auto max-w-7xl animate-pulse">
            <div className="mb-6 h-8 w-64 rounded bg-gray-200" />
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {Array.from({ length: 3 }).map((_, index) => (
                    <div key={index} className="h-28 rounded-xl bg-gray-200" />
                ))}
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <div key={index} className="h-48 rounded-xl bg-gray-200" />
                ))}
            </div>
        </div>
    );
}
