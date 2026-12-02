import type { QuestionSession } from "../types/session.types";
import SessionCard from "./SessionCard";
import { UI_TEXT } from "@/constants";

interface SessionListProps {
    sessions: QuestionSession[];
    courseTitles: Record<string, string>;
    onCancel?: (session: QuestionSession) => void;
    showInstructorActions?: boolean;
}

export default function SessionList({
    sessions,
    courseTitles,
    onCancel,
    showInstructorActions = false,
}: SessionListProps) {
    if (sessions.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
                <div className="mb-3 text-4xl">🗓️</div>
                <h3 className="text-lg font-semibold text-gray-900">{UI_TEXT.sessions.list.emptyTitle}</h3>
                <p className="mt-2 text-sm text-gray-500">{UI_TEXT.sessions.list.emptyDescription}</p>
            </div>
        );
    }

    return (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {sessions.map((session) => (
                <SessionCard
                    key={session.id}
                    session={session}
                    courseTitle={courseTitles[session.courseId] ?? UI_TEXT.common.unknownCourse}
                    onCancel={onCancel}
                    showInstructorActions={showInstructorActions}
                />
            ))}
        </div>
    );
}
