import { Link, useLocation, useNavigate } from "react-router";
import { LogOut } from "lucide-react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import RoleSwitcher from "@/features/auth/components/RoleSwitcher";
import { getDashboardPath } from "@/features/auth/utils/roleRoutes";
import { useUnreadNotifications } from "@/features/notifications/hooks/useUnreadNotifications";
import { ACCOUNT_NAV, NAV_BY_ROLE, isNavItemActive } from "@/features/navigation/navigation";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
    SidebarSeparator,
    useSidebar,
} from "@/components/ui/sidebar";
import { APP, LABELS, ROUTES, UI_TEXT } from "@/constants";

export default function AppSidebar() {
    const { user, role, logout } = useAuth();
    const { unreadCount } = useUnreadNotifications(user?.id ?? "");
    const location = useLocation();
    const navigate = useNavigate();
    const { setOpenMobile } = useSidebar();

    const dashboardPath = getDashboardPath(role);
    const navItems = role ? NAV_BY_ROLE[role] : [];

    function handleLogout() {
        setOpenMobile(false);
        logout();
        navigate(ROUTES.login, { replace: true });
    }

    function closeMobileSidebar() {
        setOpenMobile(false);
    }

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            tooltip={APP.name}
                            onClick={closeMobileSidebar}
                            render={<Link to={dashboardPath} />}
                        >
                            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
                                Q
                            </span>

                            <span className="flex min-w-0 flex-col group-data-[collapsible=icon]:hidden">
                                <span className="truncate font-semibold">{APP.name}</span>
                                <span className="truncate text-xs text-muted-foreground">
                                    {role ? LABELS.userRole[role] : ""}
                                </span>
                            </span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarSeparator />

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>{UI_TEXT.sidebar.menuGroup}</SidebarGroupLabel>

                    <SidebarGroupContent>
                        <SidebarMenu>
                            {navItems.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <SidebarMenuItem key={item.to}>
                                        <SidebarMenuButton
                                            isActive={isNavItemActive(item, location.pathname)}
                                            tooltip={item.label}
                                            onClick={closeMobileSidebar}
                                            render={<Link to={item.to} />}
                                        >
                                            <Icon />
                                            <span>{item.label}</span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            })}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                <SidebarGroup>
                    <SidebarGroupLabel>{UI_TEXT.sidebar.accountGroup}</SidebarGroupLabel>

                    <SidebarGroupContent>
                        <SidebarMenu>
                            {ACCOUNT_NAV.map((item) => {
                                const Icon = item.icon;
                                const isNotifications = item.to === ROUTES.notifications;

                                return (
                                    <SidebarMenuItem key={item.to}>
                                        <SidebarMenuButton
                                            isActive={isNavItemActive(item, location.pathname)}
                                            tooltip={item.label}
                                            onClick={closeMobileSidebar}
                                            render={<Link to={item.to} />}
                                        >
                                            <Icon />
                                            <span>{item.label}</span>
                                        </SidebarMenuButton>

                                        {isNotifications && unreadCount > 0 && (
                                            <SidebarMenuBadge>
                                                {unreadCount > 99 ? "99+" : unreadCount}
                                            </SidebarMenuBadge>
                                        )}
                                    </SidebarMenuItem>
                                );
                            })}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <div className="flex items-center gap-2 rounded-md p-2 group-data-[collapsible=icon]:hidden">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                        {user?.name?.charAt(0).toUpperCase() ?? "?"}
                    </span>

                    <div className="flex min-w-0 flex-col">
                        <span className="truncate text-sm font-medium">{user?.name ?? "—"}</span>
                        <span className="truncate text-xs text-muted-foreground">{user?.email ?? ""}</span>
                    </div>
                </div>

                <div className="px-2 group-data-[collapsible=icon]:hidden">
                    <RoleSwitcher />
                </div>

                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            onClick={handleLogout}
                            tooltip={UI_TEXT.common.logout}
                            className="text-red-600 hover:bg-red-50 hover:text-red-700"
                        >
                            <LogOut />
                            <span>{UI_TEXT.common.logout}</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>

            <SidebarRail />
        </Sidebar>
    );
}
