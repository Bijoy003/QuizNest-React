import { Link } from "react-router";
import { NotificationList } from "./NotificationList";
import { useNotifications } from "../hooks/useNotifications";
import { useNotificationActions } from "../hooks/useNotificationsActions";
import { ROUTES, UI_TEXT } from "@/constants";

interface NotificationDropdownProps {
    userId: string;
    onClose: () => void;
}

export function NotificationDropdown({ userId, onClose }: NotificationDropdownProps) {
    const notificationsQuery = useNotifications(userId);
    const notifications = notificationsQuery.data ?? [];
    const actions = useNotificationActions(userId);

    const recentNotifications = notifications.slice(0, 5);

    return (
        <div className="absolute right-0 top-full z-50 mt-3 w-[min(420px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 p-4">
                <h2 className="font-semibold text-gray-900">{UI_TEXT.notifications.dropdown.title}</h2>

                {notifications.some((notification) => !notification.isRead) && (
                    <button
                        type="button"
                        onClick={() => actions.markAllAsRead()}
                        className="text-xs font-medium text-indigo-600 hover:text-indigo-800"
                    >
                        {UI_TEXT.notifications.dropdown.markAllRead}
                    </button>
                )}
            </div>

            <div className="max-h-[420px] overflow-y-auto">
                {notificationsQuery.isLoading ? (
                    <div className="p-8 text-center text-sm text-gray-500">
                        {UI_TEXT.notifications.dropdown.loading}
                    </div>
                ) : notificationsQuery.isError ? (
                    <div className="p-4 text-center" role="alert">
                        <p className="text-sm text-red-600">
                            {notificationsQuery.error?.message ?? UI_TEXT.notifications.page.loadFailed}
                        </p>
                        <button
                            type="button"
                            onClick={() => void notificationsQuery.refetch()}
                            className="mt-2 text-xs font-medium text-indigo-600 hover:text-indigo-800"
                        >
                            {UI_TEXT.common.retry}
                        </button>
                    </div>
                ) : (
                    <NotificationList
                        notifications={recentNotifications}
                        onMarkAsRead={actions.markAsRead}
                        onDelete={actions.deleteNotification}
                    />
                )}
            </div>

            <div className="border-t border-gray-200 p-3 text-center">
                <Link
                    to={ROUTES.notifications}
                    onClick={onClose}
                    className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                >
                    {UI_TEXT.notifications.dropdown.viewAll}
                </Link>
            </div>
        </div>
    );
}
