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
              {mainNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    tooltip={item.title}
                    className="h-10 transition-all duration-200 hover:scale-[1.02] hover:translate-x-1 active:scale-[0.98]"
                  >
                    <Link href={item.url}>
                      <item.icon className="w-4 h-4" />
                      <span className="font-medium">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="px-4 text-[10px] uppercase tracking-widest font-bold text-muted-foreground/60">Security Analyzers</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {analyzers.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    tooltip={item.title}
                    className="h-10 transition-all duration-200 hover:scale-[1.02] hover:translate-x-1 active:scale-[0.98]"
                  >
                    <Link href={item.url}>
                      <item.icon className="w-4 h-4" />
                      <span className="font-medium">{item.title}</span>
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
                <SidebarMenuButton 
                  asChild 
                  tooltip="History"
                  className="h-10 transition-all duration-200 hover:scale-[1.02] hover:translate-x-1"
                >
                  <Link href="/history">
                    <History className="w-4 h-4" />
                    <span className="font-medium">Audit Log</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton 
                  asChild 
                  tooltip="Settings"
                  className="h-10 transition-all duration-200 hover:scale-[1.02] hover:translate-x-1"
                >
                  <Link href="/settings">
                    <Settings className="w-4 h-4" />
                    <span className="font-medium">Settings</span>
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