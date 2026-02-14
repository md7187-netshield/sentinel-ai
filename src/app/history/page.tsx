"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { History, Search, Download } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const logs = [
  { event: "Login Successful", user: "admin@sentinelai.io", ip: "192.168.1.104", time: "2024-03-20 14:22:10" },
  { event: "Policy Updated", user: "system", ip: "INTERNAL", time: "2024-03-20 12:05:45" },
  { event: "Scan Triggered: /media-analysis", user: "admin@sentinelai.io", ip: "192.168.1.104", time: "2024-03-20 11:30:22" },
  { event: "API Key Rotated", user: "admin@sentinelai.io", ip: "192.168.1.104", time: "2024-03-20 09:15:00" },
];

export default function HistoryPage() {
  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-headline font-bold">Audit Log</h1>
          <p className="text-muted-foreground">Transparent record of all administrative actions and system events.</p>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="w-4 h-4" />
          Export Logs
        </Button>
      </header>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center gap-4">
             <div className="relative flex-1">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
               <Input placeholder="Search event logs..." className="pl-10" />
             </div>
             <div className="flex gap-2">
                <Badge variant="secondary">Today</Badge>
                <Badge variant="outline">This Week</Badge>
             </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Event</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Source IP</TableHead>
                <TableHead className="text-right">Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.map((log, i) => (
                <TableRow key={i}>
                  <TableCell className="font-semibold text-sm">{log.event}</TableCell>
                  <TableCell className="text-xs">{log.user}</TableCell>
                  <TableCell className="font-mono text-[10px]">{log.ip}</TableCell>
                  <TableCell className="text-right text-xs text-muted-foreground">{log.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
