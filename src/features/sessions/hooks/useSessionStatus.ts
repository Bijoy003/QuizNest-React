import { useEffect, useState } from "react";
import type { QuestionSession, SessionStatus } from "../types/session.types";
import { SESSION_STATUSES } from "@/constants";

interface SessionStatusInfo {
    status: SessionStatus;
    timeUntilStart: number;
    timeRemaining: number;
}

function calculateSessionStatus(session: QuestionSession, now: number): SessionStatusInfo {
    if (session.status === SESSION_STATUSES.CANCELLED)
        return { status: SESSION_STATUSES.CANCELLED, timeUntilStart: 0, timeRemaining: 0 };

    const start = new Date(session.scheduledAt).getTime();
    const end = new Date(session.endsAt).getTime();

    if (now < start) return { status: SESSION_STATUSES.SCHEDULED, timeUntilStart: start - now, timeRemaining: 0 };
    if (now >= end) return { status: SESSION_STATUSES.COMPLETED, timeUntilStart: 0, timeRemaining: 0 };

    return { status: SESSION_STATUSES.OPEN, timeUntilStart: 0, timeRemaining: end - now };
}

export function useSessionStatus(session?: QuestionSession): SessionStatusInfo {
    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const intervalId = window.setInterval(() => setNow(Date.now()), 1000);
        return () => window.clearInterval(intervalId);
    }, []);

    if (!session) return { status: SESSION_STATUSES.SCHEDULED, timeUntilStart: 0, timeRemaining: 0 };

    return calculateSessionStatus(session, now);
}
