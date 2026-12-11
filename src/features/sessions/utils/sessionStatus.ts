import { SESSION_STATUSES } from "@/constants";
import type { QuestionSession, SessionStatus } from "../types/session.types";

export interface SessionStatusInfo {
    status: SessionStatus;
    timeUntilStart: number;
    timeRemaining: number;
}

export function getSessionStatus(session: QuestionSession, now: number = Date.now()): SessionStatus {
    if (session.status === SESSION_STATUSES.CANCELLED) return SESSION_STATUSES.CANCELLED;

    const start = new Date(session.scheduledAt).getTime();
    const end = new Date(session.endsAt).getTime();

    if (now < start) return SESSION_STATUSES.SCHEDULED;
    if (now < end) return SESSION_STATUSES.OPEN;
    return SESSION_STATUSES.COMPLETED;
}

export function getSessionStatusInfo(session: QuestionSession, now: number = Date.now()): SessionStatusInfo {
    const start = new Date(session.scheduledAt).getTime();
    const end = new Date(session.endsAt).getTime();
    const status = getSessionStatus(session, now);

    if (status === SESSION_STATUSES.SCHEDULED) return { status, timeUntilStart: start - now, timeRemaining: 0 };
    if (status === SESSION_STATUSES.OPEN) return { status, timeUntilStart: 0, timeRemaining: end - now };

    return { status, timeUntilStart: 0, timeRemaining: 0 };
}