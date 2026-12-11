import { useState } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { getDashboardPath } from "@/features/auth/utils/roleRoutes";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import { useNotificationsPage } from "../hooks/useNotifications";
import { useNotificationActions } from "../hooks/useNotificationsActions";
import { AnnouncementComposer } from "../components/AnnouncementComposer";
import { NotificationList } from "../components/NotificationList";
import { UI_TEXT, USER_ROLES } from "@/constants";
import { LoadError } from "@/components/helpers/LoadError";
import { Pagination } from "@/components/helpers/Pagination";

const PAGE_SIZE = 10;

export default function NotificationsPage() {
    const { user, role, hasRole } = useAuth();
    const userId = user?.id ?? "";
    const [page, setPage] = useState(1);

    const notificationsQuery = useNotificationsPage(userId, page, PAGE_SIZE);
    const notifications = notificationsQuery.data?.items ?? [];
    const total = notificationsQuery.data?.total ?? 0;
    const unreadCount = notificationsQuery.data?.unreadCount ?? 0;
    const currentPage = notificationsQuery.data?.page ?? page;
    const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
    const actions = useNotificationActions(userId);

    const dashboardPath = getDashboardPath(role);

    return (
        <div className="mx-auto max-w-4xl">
            <PageBreadcrumb
                items={[
                    { label: UI_TEXT.sidebar.dashboard, to: dashboardPath },
                    { label: UI_TEXT.sidebar.notifications },
                ]}
            />

            <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">{UI_TEXT.notifications.page.title}</h1>
                    <p className="mt-2 text-gray-600">{UI_TEXT.notifications.page.subtitle}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                    {unreadCount > 0 && (
                        <button
                            type="button"
                            onClick={() => actions.markAllAsRead()}
                            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            {UI_TEXT.notifications.page.markAllRead}
                        </button>
                    )}

                    {total > 0 && (
                        <button
                            type="button"
                            onClick={() => {
                                if (window.confirm(UI_TEXT.notifications.page.clearAllConfirm)) {
                                    actions.deleteAll();
                                }
                            }}
                            className="rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                        >
                            {UI_TEXT.notifications.page.clearAll}
                        </button>
                    )}
                </div>
            </div>

            {hasRole(USER_ROLES.INSTRUCTOR) && user && <AnnouncementComposer instructorId={user.id} />}

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <StatCard title={UI_TEXT.notifications.page.total} value={total} />
                <StatCard title={UI_TEXT.notifications.page.unread} value={unreadCount} />
                <StatCard title={UI_TEXT.notifications.page.read} value={total - unreadCount} />
            </div>

            <div className="mt-8 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="border-b border-gray-200 p-5">
                    <h2 className="font-semibold text-gray-900">{UI_TEXT.notifications.page.all}</h2>
                </div>

                {notificationsQuery.isLoading ? (
                    <div className="p-8 text-center text-gray-500">{UI_TEXT.notifications.page.loading}</div>
                ) : notificationsQuery.isError ? (
                    <LoadError
                        message={notificationsQuery.error?.message ?? UI_TEXT.notifications.page.loadFailed}
                        onRetry={() => void notificationsQuery.refetch()}
                    />
                ) : (
                    <>
                        <NotificationList
                            notifications={notifications}
                            onMarkAsRead={actions.markAsRead}
                            onDelete={actions.deleteNotification}
                        />
                        <div className="px-5 pb-5">
                            <Pagination page={currentPage} pageCount={pageCount} onPageChange={setPage} />
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

function StatCard({ title, value }: { title: string; value: number }) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">{title}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
        </div>
    );
}
