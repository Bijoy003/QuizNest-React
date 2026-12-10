import { Link } from "react-router";
import type { Course } from "../types/course.types";
import { LABELS, ROUTES, UI_TEXT } from "@/constants";

interface CourseCardProps {
    course: Course;
    onDelete?: (course: Course) => void;
}

export default function CourseCard({ course, onDelete }: CourseCardProps) {
    return (
        <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="mb-4 flex items-center justify-between">
                <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${course.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}
                >
                    {course.isActive ? LABELS.courseStatus.active : LABELS.courseStatus.inactive}
                </span>
                <span className="text-xs text-gray-400">{new Date(course.createdAt).toLocaleDateString()}</span>
            </div>

            <h3 className="mb-2 break-words text-lg font-semibold text-gray-900">{course.title}</h3>
            <p className="mb-5 line-clamp-3 min-h-18 text-sm text-gray-600">{course.description}</p>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                <Link
                    to={ROUTES.instructor.courseQuestions(course.id)}
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
                >
                    {UI_TEXT.courses.card.manageQuestions}
                </Link>

                <Link
                    to={ROUTES.instructor.editCourse(course.id)}
                    className="text-sm font-medium text-gray-700 hover:text-gray-900"
                >
                    {UI_TEXT.courses.card.edit}
                </Link>

                {onDelete && (
                    <button
                        type="button"
                        onClick={() => onDelete(course)}
                        className="text-sm font-medium text-red-600 hover:text-red-800"
                    >
                        {UI_TEXT.courses.card.delete}
                    </button>
                )}
            </div>
        </article>
    );
}
