import type { Course } from "../types/course.types";
import { UI_TEXT } from "@/constants";

interface StudentCourseCardProps {
    course: Course;
    isEnrolled: boolean;
    isEnrolling: boolean;
    onEnroll: (courseId: string) => void;
}

export default function StudentCourseCard({ course, isEnrolled, isEnrolling, onEnroll }: StudentCourseCardProps) {
    return (
        <article className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="mb-4">
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
                    {UI_TEXT.courses.card.badge}
                </span>
            </div>

            <h3 className="mb-2 break-words text-lg font-semibold text-gray-900">{course.title}</h3>
            <p className="mb-6 flex-1 line-clamp-3 text-sm text-gray-600">{course.description}</p>

            {isEnrolled ? (
                <button disabled className="w-full rounded-xl bg-green-100 px-4 py-3 font-medium text-green-700">
                    {UI_TEXT.courses.studentCard.enrolled}
                </button>
            ) : (
                <button
                    type="button"
                    disabled={isEnrolling}
                    onClick={() => onEnroll(course.id)}
                    className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:opacity-60"
                >
                    {isEnrolling ? UI_TEXT.courses.studentCard.enrolling : UI_TEXT.courses.studentCard.enroll}
                </button>
            )}
        </article>
    );
}
