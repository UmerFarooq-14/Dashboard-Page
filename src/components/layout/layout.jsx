import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import AppSidebar from "./appSidebar"
import ModeToggle from "../mode-toggle"
import ProfileMenu from "../profileMenu"
export default function Layout({ children }) {
    return (
        <SidebarProvider>
            <AppSidebar />
            <main className="w-screen">
                <div className="flex justify-between items-center p-2 border-2">
                    <SidebarTrigger />
                    <div className="flex gap-5">
                    <ModeToggle />
                    <ProfileMenu />
                    </div>
                </div>
                {children}
            </main>
        </SidebarProvider>
    )
}