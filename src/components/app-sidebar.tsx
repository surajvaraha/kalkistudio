"use client"

import * as React from "react"
import {
    LayoutDashboard,
    Map,
    Factory,
    Truck,
    Leaf,
    BarChart3,
    Settings,
} from "lucide-react"

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarGroupContent,
} from "@/components/ui/sidebar"

const data = {
    navMain: [
        {
            title: "Dashboard",
            url: "/",
            icon: LayoutDashboard,
        },
        {
            title: "Sites",
            url: "/sites",
            icon: Map,
        },
        {
            title: "Facilities",
            url: "/facilities",
            icon: Factory,
        },
        {
            title: "Biomass Dispatch",
            url: "/biomass-dispatch",
            icon: Truck,
        },
        {
            title: "Biochar Dispatch",
            url: "/biochar-dispatch",
            icon: Leaf,
        },
        {
            title: "Cycles",
            url: "/cycles",
            icon: BarChart3,
        },
    ],
    secondary: [
        {
            title: "Settings",
            url: "/settings",
            icon: Settings,
        },
    ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    return (
        <Sidebar variant="inset" {...props}>
            <SidebarHeader>
                <div className="flex items-center gap-2 px-4 py-2">
                    <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                        K
                    </div>
                    <div className="flex flex-col gap-0.5 leading-none">
                        <span className="font-bold text-lg tracking-tight">KALKI</span>
                        <span className="text-xs text-muted-foreground font-medium">STUDIO</span>
                    </div>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Management</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {data.navMain.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild tooltip={item.title}>
                                        <a href={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </a>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
                <SidebarGroup className="mt-auto">
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {data.secondary.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild size="sm">
                                        <a href={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </a>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg">
                            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
                                <div className="text-xs font-medium">VD</div>
                            </div>
                            <div className="flex flex-col gap-0.5 leading-none overflow-hidden">
                                <span className="font-medium text-sm truncate">Varaha Admin</span>
                                <span className="text-[10px] text-muted-foreground truncate">admin@varaha.earth</span>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    )
}
