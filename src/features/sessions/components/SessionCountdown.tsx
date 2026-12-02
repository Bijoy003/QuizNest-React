import { useSessionStatus } from "../hooks/useSessionStatus";
import type { QuestionSession } from "../types/session.types";
import { SESSION_STATUSES, UI_TEXT } from "@/constants";

interface SessionCountdownProps {
    session: QuestionSession;
}

function formatTime(milliseconds: number): string {
    const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (days > 0) return `${days}d ${hours}h ${minutes}m`;
    if (hours > 0) return `${hours}h ${minutes}m ${seconds}s`;
    if (minutes > 0) return `${minutes}m ${seconds}s`;

    return `${seconds}s`;
}

export default function SessionCountdown({ session }: SessionCountdownProps) {
    const { status, timeUntilStart, timeRemaining } = useSessionStatus(session);

    if (status === SESSION_STATUSES.SCHEDULED) {
        return (
            <div>
                <p className="text-xs text-gray-500">{UI_TEXT.sessions.countdown.startsIn}</p>
                <p className="font-semibold text-blue-600">{formatTime(timeUntilStart)}</p>
            </div>
        );
    }

    if (status === SESSION_STATUSES.OPEN) {
        return (
            <div>
                <p className="text-xs text-gray-500">{UI_TEXT.sessions.countdown.timeRemaining}</p>
                <p className="font-semibold text-green-600">{formatTime(timeRemaining)}</p>
            </div>
        );
    }

    if (status === SESSION_STATUSES.COMPLETED) {
        return <p className="text-sm font-medium text-gray-500">{UI_TEXT.sessions.countdown.completed}</p>;
    }

    return <p className="text-sm font-medium text-red-600">{UI_TEXT.sessions.countdown.cancelled}</p>;
}
