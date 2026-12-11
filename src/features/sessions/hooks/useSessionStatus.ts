import { useEffect, useState } from "react";
import { SESSION_STATUSES } from "@/constants";
import type { QuestionSession } from "../types/session.types";
import { getSessionStatusInfo, type SessionStatusInfo } from "../utils/sessionStatus";

export function useSessionStatus(session?: QuestionSession): SessionStatusInfo {
    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const intervalId = window.setInterval(() => setNow(Date.now()), 1000);
        return () => window.clearInterval(intervalId);
    }, []);

    if (!session) return { status: SESSION_STATUSES.SCHEDULED, timeUntilStart: 0, timeRemaining: 0 };

    return getSessionStatusInfo(session, now);
}