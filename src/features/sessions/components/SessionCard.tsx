import { Link } from "react-router";
import type { QuestionSession } from "../types/session.types";
import { useSessionStatus } from "../hooks/useSessionStatus";
import SessionStatusBadge from "./SessionStatusBadge";
import SessionCountdown from "./SessionCountdown";
import { ROUTES, SESSION_STATUSES, UI_TEXT } from "@/constants";

interface SessionCardProps {
    session: QuestionSession;
    courseTitle: string;
    onCancel?: (session: QuestionSession) => void;
    showInstructorActions?: boolean;
}

export default function SessionCard({
    session,
    courseTitle,
    onCancel,
    showInstructorActions = false,
}: SessionCardProps) {
    const { status } = useSessionStatus(session);

    return (
        <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="mb-3 flex items-center justify-between gap-3">
                <SessionStatusBadge status={status} />
                <span className="text-xs text-gray-400">{new Date(session.scheduledAt).toLocaleDateString()}</span>
            </div>

            <h3 className="text-lg font-semibold text-gray-900">{courseTitle}</h3>

            <p className="mt-2 text-sm text-gray-500">
                {new Date(session.scheduledAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}
            </p>

            <div className="mt-4 rounded-xl bg-gray-50 p-4">
                <SessionCountdown session={session} />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
                <Link
                    to={ROUTES.sessionDetails(session.id)}
                    className="flex-1 rounded-lg bg-indigo-600 px-4 py-2.5 text-center text-sm font-medium text-white transition hover:bg-indigo-700"
                >
                    {UI_TEXT.sessions.card.viewSession}
                </Link>

                {showInstructorActions && status === SESSION_STATUSES.SCHEDULED && onCancel && (
                    <button
                        type="button"
                        onClick={() => onCancel(session)}
                        className="rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                    >
                        {UI_TEXT.sessions.card.cancel}
                    </button>
                )}
            </div>
        </article>
    );
}
