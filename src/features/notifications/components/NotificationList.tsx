import type { Notification } from "../types/notification.types";
import { NotificationItem } from "./NotificationItem";
import { UI_TEXT } from "@/constants";

interface NotificationListProps {
    notifications: Notification[];
    onMarkAsRead?: (id: string) => void;
    onDelete?: (id: string) => void;
}

export function NotificationList({ notifications, onMarkAsRead, onDelete }: NotificationListProps) {
    if (notifications.length === 0) {
        return (
            <div className="py-16 text-center">
                <div className="text-5xl">🔔</div>
                <h3 className="mt-4 font-semibold text-gray-900">{UI_TEXT.notifications.list.emptyTitle}</h3>
                <p className="mt-2 text-sm text-gray-500">{UI_TEXT.notifications.list.emptyDescription}</p>
            </div>
        );
    }

    return (
        <div className="divide-y divide-gray-100">
            {notifications.map((notification) => (
                <NotificationItem
                    key={notification.id}
                    notification={notification}
                    onMarkAsRead={onMarkAsRead}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}
