import { SidebarTrigger } from "@/components/ui/sidebar";
import { NotificationBell } from "@/features/notifications/components/NotificationBell";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { APP } from "@/constants";

export default function AppTopbar() {
    const { user } = useAuth();

    return (
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b bg-white/90 px-4 backdrop-blur sm:px-6">
            <div className="flex min-w-0 items-center gap-2">
                <SidebarTrigger />

                <span className="truncate text-sm font-semibold text-gray-900 md:hidden">{APP.name}</span>
            </div>

            <div className="flex items-center gap-2">{user && <NotificationBell userId={user.id} />}</div>
        </header>
    );
}
