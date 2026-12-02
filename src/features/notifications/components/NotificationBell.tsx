import { useState } from "react";
import { useUnreadNotifications } from "../hooks/useUnreadNotifications";
import { NotificationDropdown } from "./NotificationDropdown";
import { UI_TEXT } from "@/constants";

interface NotificationBellProps {
    userId: string;
}

export function NotificationBell({ userId }: NotificationBellProps) {
    const [isOpen, setIsOpen] = useState(false);
    const { unreadCount } = useUnreadNotifications(userId);

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setIsOpen((previous) => !previous)}
                className="relative flex h-10 w-10 items-center justify-center rounded-full text-xl transition hover:bg-gray-100"
                aria-label={UI_TEXT.notifications.bell.ariaLabel}
            >
                🔔
                {unreadCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                        {unreadCount > 99 ? UI_TEXT.notifications.bell.maxBadge : unreadCount}
                    </span>
                )}
            </button>

            {isOpen && (
                <>
                    <button
                        type="button"
                        aria-label={UI_TEXT.notifications.bell.closeAriaLabel}
                        className="fixed inset-0 z-40 cursor-default"
                        onClick={() => setIsOpen(false)}
                    />

                    <div className="relative z-50">
                        <NotificationDropdown userId={userId} onClose={() => setIsOpen(false)} />
                    </div>
                </>
            )}
        </div>
    );
}
