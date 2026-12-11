import { useMemo, useState } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useCourses } from "@/features/courses/hooks/useCourses";
import { useStudentSubmissionsPage } from "../hooks/useStudentSubmissions";
import { SubmissionList } from "../components/SubmissionList";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import { FILTERS, ROUTES, UI_TEXT } from "@/constants";
import { LoadError } from "@/components/helpers/LoadError";
import { useQueryStatus } from "@/lib/query/useQueryStatus";
import { Pagination } from "@/components/helpers/Pagination";

const PAGE_SIZE = 9;

export default function StudentSubmissionsPage() {
    const { user } = useAuth();
    const studentId = user?.id ?? "";

    const [selectedCourseId, setSelectedCourseId] = useState<string>(FILTERS.ALL);
    const [searchTerm, setSearchTerm] = useState("");
    const [page, setPage] = useState(1);

    const submissionsQuery = useStudentSubmissionsPage(studentId, page, PAGE_SIZE, {
        courseId: selectedCourseId === FILTERS.ALL ? undefined : selectedCourseId,
        search: searchTerm,
    });
    const submissions = submissionsQuery.data?.items ?? [];
    const total = submissionsQuery.data?.total ?? 0;
    const stats = submissionsQuery.data?.stats;
    const currentPage = submissionsQuery.data?.page ?? page;
    const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));

    const coursesQuery = useCourses();
    const { data: courses = [] } = coursesQuery;

    const status = useQueryStatus(submissionsQuery, coursesQuery);

    const courseTitles = useMemo(() => {
        return Object.fromEntries(courses.map((course) => [course.id, course.title]));
    }, [courses]);

    if (status.isLoading) {
        return <SubmissionHistoryLoading />;
    }

    if (status.error) {
        return <LoadError message={UI_TEXT.submissions.studentList.loadFailed} onRetry={status.retry} />;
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
                <SubmissionStat title={UI_TEXT.submissions.studentList.total} value={stats?.total ?? 0} />

                <SubmissionStat title={UI_TEXT.submissions.studentList.courses} value={stats?.courseCount ?? 0} />

                <SubmissionStat
                    title={UI_TEXT.submissions.studentList.latest}
                    value={
                        stats?.latestSubmittedAt
                            ? new Date(stats.latestSubmittedAt).toLocaleDateString()
                            : UI_TEXT.submissions.studentList.emptyValue
                    }
                />
            </div>

            <div className="mb-6 flex flex-col gap-4 sm:flex-row">
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) => {
                        setSearchTerm(event.target.value);
                        setPage(1);
                    }}
                    placeholder={UI_TEXT.submissions.studentList.searchPlaceholder}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />

                <select
                    value={selectedCourseId}
                    onChange={(event) => {
                        setSelectedCourseId(event.target.value);
                        setPage(1);
                    }}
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

            <SubmissionList submissions={submissions} courseTitles={courseTitles} />
            <Pagination page={currentPage} pageCount={pageCount} onPageChange={setPage} />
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
