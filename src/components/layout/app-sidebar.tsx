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
  { title: "Dashboard", icon: LayoutDashboard, url: "/", color: "text-blue-400", bg: "bg-blue-400/10", border: "bg-blue-400" },
  { title: "Incidents", icon: ShieldAlert, url: "/incidents", color: "text-orange-400", bg: "bg-orange-400/10", border: "bg-orange-400" },
  { title: "Threat Intelligence", icon: Activity, url: "/threat-intel", color: "text-cyan-400", bg: "bg-cyan-400/10", border: "bg-cyan-400" },
];

const analyzers = [
  { title: "Email Analysis", icon: MailWarning, url: "/email-analysis", color: "text-yellow-400", bg: "bg-yellow-400/10", border: "bg-yellow-400" },
  { title: "Media & Deepfakes", icon: Video, url: "/media-analysis", color: "text-purple-400", bg: "bg-purple-400/10", border: "bg-purple-400" },
  { title: "Prompt Guard", icon: MessageSquareWarning, url: "/prompt-guard", color: "text-rose-400", bg: "bg-rose-400/10", border: "bg-rose-400" },
  { title: "Credential Scan", icon: Key, url: "/credential-scan", color: "text-emerald-400", bg: "bg-emerald-400/10", border: "bg-emerald-400" },
  { title: "Website Guard", icon: Globe, url: "/website-guard", color: "text-indigo-400", bg: "bg-indigo-400/10", border: "bg-indigo-400" },
  { title: "Attachment Verify", icon: FileSearch, url: "/attachment-verify", color: "text-red-400", bg: "bg-red-400/10", border: "bg-red-400" },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar variant="sidebar" collapsible="icon" className="border-r border-white/5 bg-background">
      <SidebarHeader className="h-20 flex items-center px-6">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="p-2 bg-severity-high/10 rounded-xl transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 shadow-lg shadow-severity-high/5">
            <ShieldAlert className="w-6 h-6 text-severity-high" />
          </div>
          <span className="text-xl font-headline font-bold tracking-tight bg-gradient-to-br from-white to-white/60 bg-clip-text text-transparent">SentinelAI</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-3 py-4 space-y-6">
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground/40 mb-2">Operations</SidebarGroupLabel>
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
                        "group h-11 transition-all duration-300 ease-out hover:-translate-y-0.5 relative rounded-lg",
                        isActive ? cn(item.bg, "font-semibold ring-1 ring-white/5") : "hover:bg-white/5"
                      )}
                    >
                      <Link href={item.url} className="flex items-center gap-3 w-full px-3">
                        {isActive && (
                          <div className={cn("absolute left-0 top-2 bottom-2 w-1 rounded-full", item.border)} />
                        )}
                        <item.icon className={cn(
                          "w-4 h-4 transition-all duration-300",
                          isActive ? item.color : "text-neutral-500 group-hover:" + item.color
                        )} />
                        <span className={cn(
                          "transition-colors duration-300 text-sm",
                          isActive ? "text-white" : "text-neutral-400 group-hover:text-white"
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

        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground/40 mb-2">Detection Pipeline</SidebarGroupLabel>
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
                        "group h-11 transition-all duration-300 ease-out hover:-translate-y-0.5 relative rounded-lg",
                        isActive ? cn(item.bg, "font-semibold ring-1 ring-white/5") : "hover:bg-white/5"
                      )}
                    >
                      <Link href={item.url} className="flex items-center gap-3 w-full px-3">
                        {isActive && (
                          <div className={cn("absolute left-0 top-2 bottom-2 w-1 rounded-full", item.border)} />
                        )}
                        <item.icon className={cn(
                          "w-4 h-4 transition-all duration-300",
                          isActive ? item.color : "text-neutral-500 group-hover:" + item.color
                        )} />
                        <span className={cn(
                          "transition-colors duration-300 text-sm",
                          isActive ? "text-white" : "text-neutral-400 group-hover:text-white"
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

        <div className="mt-auto px-2 space-y-1">
          <SidebarMenuButton 
            asChild 
            className={cn(
              "group h-11 transition-all duration-300 rounded-lg",
              pathname === "/history" ? "bg-white/5 font-semibold" : "hover:bg-white/5"
            )}
          >
            <Link href="/history" className="flex items-center gap-3 px-3">
              <History className={cn(
                "w-4 h-4 transition-colors duration-300",
                pathname === "/history" ? "text-blue-400" : "text-neutral-500 group-hover:text-blue-400"
              )} />
              <span className="text-sm text-neutral-400 group-hover:text-white">Audit Log</span>
            </Link>
          </SidebarMenuButton>
          <SidebarMenuButton 
            asChild 
            className={cn(
              "group h-11 transition-all duration-300 rounded-lg",
              pathname === "/settings" ? "bg-white/5 font-semibold" : "hover:bg-white/5"
            )}
          >
            <Link href="/settings" className="flex items-center gap-3 px-3">
              <Settings className={cn(
                "w-4 h-4 transition-colors duration-300",
                pathname === "/settings" ? "text-neutral-200" : "text-neutral-500 group-hover:text-neutral-200"
              )} />
              <span className="text-sm text-neutral-400 group-hover:text-white">Settings</span>
            </Link>
          </SidebarMenuButton>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}