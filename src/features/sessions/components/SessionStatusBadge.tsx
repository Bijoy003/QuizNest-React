import type { SessionStatus } from "../types/session.types";
import { LABELS } from "@/constants";

interface SessionStatusBadgeProps {
    status: SessionStatus;
}

const statusStyles: Record<SessionStatus, string> = {
    SCHEDULED: "bg-blue-100 text-blue-700",
    OPEN: "bg-green-100 text-green-700",
    COMPLETED: "bg-gray-100 text-gray-700",
    CANCELLED: "bg-red-100 text-red-700",
};

export default function SessionStatusBadge({ status }: SessionStatusBadgeProps) {
    return (
        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}>
            {LABELS.sessionStatus[status]}
        </span>
    );
}
