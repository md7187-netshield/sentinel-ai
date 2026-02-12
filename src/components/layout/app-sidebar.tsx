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

const mainNav = [
  { title: "Dashboard", icon: LayoutDashboard, url: "/" },
  { title: "Incidents", icon: ShieldAlert, url: "/incidents" },
  { title: "Threat Intelligence", icon: Activity, url: "/threat-intel" },
];

const analyzers = [
  { title: "Email Analysis", icon: MailWarning, url: "/email-analysis" },
  { title: "Media & Deepfakes", icon: Video, url: "/media-analysis" },
  { title: "Prompt Guard", icon: MessageSquareWarning, url: "/prompt-guard" },
  { title: "Credential Scan", icon: Key, url: "/credential-scan" },
  { title: "Website Guard", icon: Globe, url: "/website-guard" },
  { title: "Attachment Verify", icon: FileSearch, url: "/attachment-verify" },
];

export function AppSidebar() {
  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader className="h-16 flex items-center px-6 border-b">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-8 h-8 text-severity-high" />
          <span className="text-xl font-headline font-bold tracking-tight">SentinelAI</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Security Analyzers</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {analyzers.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="History">
                  <Link href="/history">
                    <History />
                    <span>Audit Log</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Settings">
                  <Link href="/settings">
                    <Settings />
                    <span>Settings</span>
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