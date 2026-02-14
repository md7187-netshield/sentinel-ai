"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { 
  ShieldAlert, 
  LayoutDashboard, 
  MailWarning, 
  Video, 
  Key, 
  Globe, 
  MessageSquareWarning, 
  FileSearch, 
  Settings, 
  History,
  Activity
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const mainNav = [
  { title: "Dashboard", icon: LayoutDashboard, url: "/", color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400" },
  { title: "Incidents", icon: ShieldAlert, url: "/incidents", color: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-400" },
  { title: "Threat Intelligence", icon: Activity, url: "/threat-intel", color: "text-cyan-400", bg: "bg-cyan-400/10", border: "border-cyan-400" },
];

const analyzers = [
  { title: "Email Analysis", icon: MailWarning, url: "/email-analysis", color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400" },
  { title: "Media & Deepfakes", icon: Video, url: "/media-analysis", color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400" },
  { title: "Prompt Guard", icon: MessageSquareWarning, url: "/prompt-guard", color: "text-rose-400", bg: "bg-rose-400/10", border: "border-rose-400" },
  { title: "Credential Scan", icon: Key, url: "/credential-scan", color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400" },
  { title: "Website Guard", icon: Globe, url: "/website-guard", color: "text-indigo-400", bg: "bg-indigo-400/10", border: "border-indigo-400" },
  { title: "Attachment Verify", icon: FileSearch, url: "/attachment-verify", color: "text-red-400", bg: "bg-red-400/10", border: "border-red-400" },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar variant="sidebar" collapsible="icon" className="border-r border-border/50">
      <SidebarHeader className="h-16 flex items-center px-6 border-b border-border/50">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="p-1.5 bg-severity-high/10 rounded-lg transition-transform group-hover:rotate-12">
            <ShieldAlert className="w-6 h-6 text-severity-high" />
          </div>
          <span className="text-xl font-headline font-bold tracking-tight">SentinelAI</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-2 py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-[10px] uppercase tracking-widest font-bold text-muted-foreground/60">Main Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => {
                const isActive = pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      tooltip={item.title}
                      className={cn(
                        "group h-10 transition-all duration-300 ease-out hover:-translate-y-0.5 relative",
                        isActive ? cn(item.bg, "font-semibold") : "hover:bg-neutral-800/40"
                      )}
                    >
                      <Link href={item.url} className="flex items-center gap-2 w-full">
                        {isActive && (
                          <div className={cn("absolute left-0 top-2 bottom-2 w-1 rounded-r-full", item.border.replace('border-', 'bg-'))} />
                        )}
                        <item.icon className={cn(
                          "w-4 h-4 transition-colors duration-300",
                          isActive ? item.color : "text-neutral-400 group-hover:" + item.color
                        )} />
                        <span className={cn(
                          "transition-colors duration-300",
                          isActive ? "text-white" : "text-neutral-300 group-hover:text-white"
                        )}>
                          {item.title}
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="px-4 text-[10px] uppercase tracking-widest font-bold text-muted-foreground/60">Security Analyzers</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {analyzers.map((item) => {
                const isActive = pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      tooltip={item.title}
                      className={cn(
                        "group h-10 transition-all duration-300 ease-out hover:-translate-y-0.5 relative",
                        isActive ? cn(item.bg, "font-semibold") : "hover:bg-neutral-800/40"
                      )}
                    >
                      <Link href={item.url} className="flex items-center gap-2 w-full">
                        {isActive && (
                          <div className={cn("absolute left-0 top-2 bottom-2 w-1 rounded-r-full", item.border.replace('border-', 'bg-'))} />
                        )}
                        <item.icon className={cn(
                          "w-4 h-4 transition-colors duration-300",
                          isActive ? item.color : "text-neutral-400 group-hover:" + item.color
                        )} />
                        <span className={cn(
                          "transition-colors duration-300",
                          isActive ? "text-white" : "text-neutral-300 group-hover:text-white"
                        )}>
                          {item.title}
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton 
                  asChild 
                  tooltip="Audit Log"
                  className={cn(
                    "group h-10 transition-all duration-300 hover:-translate-y-0.5",
                    pathname === "/history" ? "bg-neutral-800/60 font-semibold" : "hover:bg-neutral-800/40"
                  )}
                >
                  <Link href="/history">
                    <History className={cn(
                      "w-4 h-4 transition-colors duration-300",
                      pathname === "/history" ? "text-blue-400" : "text-neutral-400 group-hover:text-blue-400"
                    )} />
                    <span className={cn(
                      "transition-colors duration-300",
                      pathname === "/history" ? "text-white" : "text-neutral-300 group-hover:text-white"
                    )}>
                      Audit Log
                    </span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton 
                  asChild 
                  tooltip="Settings"
                  className={cn(
                    "group h-10 transition-all duration-300 hover:-translate-y-0.5",
                    pathname === "/settings" ? "bg-neutral-800/60 font-semibold" : "hover:bg-neutral-800/40"
                  )}
                >
                  <Link href="/settings">
                    <Settings className={cn(
                      "w-4 h-4 transition-colors duration-300",
                      pathname === "/settings" ? "text-neutral-200" : "text-neutral-400 group-hover:text-neutral-200"
                    )} />
                    <span className={cn(
                      "transition-colors duration-300",
                      pathname === "/settings" ? "text-white" : "text-neutral-300 group-hover:text-white"
                    )}>
                      Settings
                    </span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
