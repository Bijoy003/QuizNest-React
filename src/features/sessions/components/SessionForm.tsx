import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { sessionSchema, type SessionFormValues } from "../schemas/sessionSchema";
import type { Course } from "@/features/courses/types/course.types";
import { UI_TEXT } from "@/constants";

interface SessionFormProps {
    courses: Course[];
    isSubmitting?: boolean;
    onSubmit: (values: SessionFormValues) => void;
}

function getMinDateTime(): string {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
}

export default function SessionForm({ courses, isSubmitting = false, onSubmit }: SessionFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SessionFormValues>({
        resolver: zodResolver(sessionSchema),
        defaultValues: { courseId: "", scheduledAt: "" },
    });

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
                <label htmlFor="courseId" className="mb-2 block text-sm font-medium text-gray-700">
                    {UI_TEXT.sessions.form.courseLabel}
                </label>
                <select
                    id="courseId"
                    {...register("courseId")}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                    <option value="">{UI_TEXT.sessions.form.selectCourse}</option>
                    {courses
                        .filter((course) => course.isActive)
                        .map((course) => (
                            <option key={course.id} value={course.id}>
                                {course.title}
                            </option>
                        ))}
                </select>
                {errors.courseId && <p className="mt-1 text-sm text-red-600">{errors.courseId.message}</p>}
            </div>

            <div>
                <label htmlFor="scheduledAt" className="mb-2 block text-sm font-medium text-gray-700">
                    {UI_TEXT.sessions.form.dateLabel}
                </label>
                <input
                    id="scheduledAt"
                    type="datetime-local"
                    min={getMinDateTime()}
                    {...register("scheduledAt")}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
                {errors.scheduledAt && <p className="mt-1 text-sm text-red-600">{errors.scheduledAt.message}</p>}
                <p className="mt-2 text-sm text-gray-500">{UI_TEXT.sessions.form.note}</p>
            </div>

            <div className="rounded-xl bg-indigo-50 p-4 text-sm text-indigo-700">
                <p className="font-medium">{UI_TEXT.sessions.form.autoTitle}</p>
                <p className="mt-1">{UI_TEXT.sessions.form.autoDescription}</p>
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isSubmitting ? UI_TEXT.sessions.form.submitting : UI_TEXT.sessions.form.submit}
            </button>
        </form>
    );
}
