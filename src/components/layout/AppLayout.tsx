import { Outlet } from "react-router";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import AppSidebar from "./AppSidebar";
import AppTopbar from "./AppTopbar";
import { Toaster } from "../helpers/Toaster";

export default function AppLayout() {
    return (
        <TooltipProvider>
            <SidebarProvider>
                <AppSidebar />

                <SidebarInset className="bg-gray-50">
                    <AppTopbar />

                    <div className="flex-1 p-4 sm:p-6 lg:p-8">
                        <Outlet />
                    </div>
                </SidebarInset>
                <Toaster />
            </SidebarProvider>
        </TooltipProvider>
    );
}
