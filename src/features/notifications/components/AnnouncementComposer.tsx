import { useState, type FormEvent } from "react";
import { useInstructorCourses } from "@/features/courses/hooks/useInstructorCourses";
import { MESSAGES, UI_TEXT } from "@/constants";
import { useSendAnnouncement } from "../hooks/useSendAnnouncement";

interface AnnouncementComposerProps {
    instructorId: string;
}

/**
 * Lets an instructor post a message to every student enrolled in one of their
 * own courses. Recipients are resolved by the server (or the mock repository),
 * never selected in the browser.
 */
export function AnnouncementComposer({ instructorId }: AnnouncementComposerProps) {
    const { data: courses = [], isLoading } = useInstructorCourses(instructorId);
    const sendAnnouncement = useSendAnnouncement(instructorId);

    const [courseId, setCourseId] = useState("");
    const [title, setTitle] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const text = UI_TEXT.notifications.composer;
    const selectedCourseId = courseId || courses[0]?.id || "";

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (!selectedCourseId) {
            setError(MESSAGES.session.selectCourse);

            return;
        }

        const trimmedTitle = title.trim();
        const trimmedMessage = message.trim();

        if (trimmedTitle.length < 3) {
            setError(MESSAGES.notification.titleMin);

            return;
        }

        if (trimmedTitle.length > 120) {
            setError(MESSAGES.notification.titleMax);

            return;
        }

        if (trimmedMessage.length < 3) {
            setError(MESSAGES.notification.messageMin);

            return;
        }

        if (trimmedMessage.length > 1000) {
            setError(MESSAGES.notification.messageMax);

            return;
        }

        try {
            const result = await sendAnnouncement.mutateAsync({
                courseId: selectedCourseId,
                request: { title: trimmedTitle, message: trimmedMessage },
            });

            setSuccess(text.success(result.created));
            setTitle("");
            setMessage("");
        } catch (cause) {
            setError(cause instanceof Error ? cause.message : MESSAGES.notification.announceFailed);
        }
    }

    if (isLoading) {
        return (
            <section className="mt-6 rounded-xl border border-gray-200 bg-white p-5 text-sm text-gray-500 shadow-sm">
                {text.loadingCourses}
            </section>
        );
    }

    if (courses.length === 0) {
        return (
            <section className="mt-6 rounded-xl border border-gray-200 bg-white p-5 text-sm text-gray-500 shadow-sm">
                {text.noCourses}
            </section>
        );
    }

    return (
        <section className="mt-6 rounded-xl border border-indigo-100 bg-white shadow-sm">
            <div className="border-b border-gray-200 p-5">
                <h2 className="font-semibold text-gray-900">{text.title}</h2>
                <p className="mt-1 text-sm text-gray-500">{text.subtitle}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">
                <div>
                    <label htmlFor="announcement-course" className="mb-2 block text-sm font-medium text-gray-700">
                        {text.course}
                    </label>

                    <select
                        id="announcement-course"
                        value={selectedCourseId}
                        onChange={(event) => setCourseId(event.target.value)}
                        className="w-full rounded-lg border px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    >
                        {courses.map((course) => (
                            <option key={course.id} value={course.id}>
                                {course.title}
                                {course.isActive ? "" : " (inactive)"}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="announcement-title" className="mb-2 block text-sm font-medium text-gray-700">
                        {text.titleLabel}
                    </label>

                    <input
                        id="announcement-title"
                        type="text"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        maxLength={120}
                        placeholder={text.titlePlaceholder}
                        className="w-full rounded-lg border px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                </div>

                <div>
                    <label htmlFor="announcement-message" className="mb-2 block text-sm font-medium text-gray-700">
                        {text.messageLabel}
                    </label>

                    <textarea
                        id="announcement-message"
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        maxLength={1000}
                        rows={4}
                        placeholder={text.messagePlaceholder}
                        className="w-full resize-y rounded-lg border px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                </div>

                {error && <p className="text-sm text-red-600">{error}</p>}
                {success && <p className="text-sm text-emerald-600">{success}</p>}

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={sendAnnouncement.isPending}
                        className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {sendAnnouncement.isPending ? text.submitting : text.submit}
                    </button>
                </div>
            </form>
        </section>
    );
}