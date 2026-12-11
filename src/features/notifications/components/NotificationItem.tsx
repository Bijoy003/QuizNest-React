import { Link } from "react-router";
import type { Notification } from "../types/notification.types";
import { NOTIFICATION_ICONS, UI_TEXT } from "@/constants";
import { formatNotificationMessage } from "../utils/notificationUtils";

interface NotificationItemProps {
    notification: Notification;
    onMarkAsRead?: (id: string) => void;
    onDelete?: (id: string) => void;
}

export function NotificationItem({ notification, onMarkAsRead, onDelete }: NotificationItemProps) {
    const icon = NOTIFICATION_ICONS[notification.type];

    return (
        <div
            className={`flex gap-4 border-b border-gray-100 p-4 transition ${notification.isRead ? "bg-white" : "bg-indigo-50/60"}`}
        >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-xl shadow-sm">
                {icon}
            </div>

            <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <h3
                            className={`text-sm ${notification.isRead ? "font-medium" : "font-semibold"} text-gray-900`}
                        >
                            {notification.title}
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-gray-600">
                            {formatNotificationMessage(notification.type, notification.message)}
                        </p>
                    </div>

                    {!notification.isRead && <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-indigo-600" />}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                    <span className="text-xs text-gray-400">{formatNotificationDate(notification.createdAt)}</span>

                    {notification.actionUrl && (
                        <Link
                            to={notification.actionUrl}
                            onClick={() => onMarkAsRead?.(notification.id)}
                            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                        >
                            {UI_TEXT.notifications.item.view}
                        </Link>
                    )}

                    {!notification.isRead && (
                        <button
                            type="button"
                            onClick={() => onMarkAsRead?.(notification.id)}
                            className="text-xs font-medium text-gray-500 hover:text-gray-800"
                        >
                            {UI_TEXT.notifications.item.markAsRead}
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={() => onDelete?.(notification.id)}
                        className="text-xs font-medium text-red-500 hover:text-red-700"
                    >
                        {UI_TEXT.notifications.item.delete}
                    </button>
                </div>
            </div>
        </div>
    );
}

function formatNotificationDate(date: string): string {
    const notificationDate = new Date(date);
    const now = new Date();
    const diff = now.getTime() - notificationDate.getTime();

    if (diff < 60_000) return UI_TEXT.notifications.item.justNow;
    if (diff < 3_600_000) return UI_TEXT.notifications.item.minutesAgo(Math.floor(diff / 60_000));
    if (diff < 86_400_000) return UI_TEXT.notifications.item.hoursAgo(Math.floor(diff / 3_600_000));

    return notificationDate.toLocaleDateString();
}
