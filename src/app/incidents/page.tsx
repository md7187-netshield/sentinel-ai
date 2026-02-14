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
import { 
  ShieldAlert, 
  Clock, 
  Filter, 
  Download,
  AlertCircle,
  MoreVertical
} from "lucide-react";
import { Button } from "@/components/ui/button";

const incidents = [
  { id: "INC-9382", type: "Phishing Attempt", source: "External Email", severity: "high", time: "2 mins ago", status: "Blocked" },
  { id: "INC-9381", type: "Potential Deepfake", source: "Zoom Meeting (ID: 829...)", severity: "critical", time: "15 mins ago", status: "Review" },
  { id: "INC-9380", type: "Credential Exposure", source: "GitHub Public Repo", severity: "critical", time: "42 mins ago", status: "Resolved" },
  { id: "INC-9379", type: "Suspicious Domain", source: "https://g00gle-support.com", severity: "medium", time: "1 hour ago", status: "Flagged" },
  { id: "INC-9378", type: "Prompt Injection", source: "Internal Chatbot", severity: "low", time: "3 hours ago", status: "Safe" },
];

export default function IncidentsPage() {
  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-headline font-bold">Security Incidents</h1>
          <p className="text-muted-foreground">Comprehensive log of all detected threats and system alerts.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
        </div>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <AlertCircle className="w-5 h-5 text-severity-high" />
            Active Incident Feed
          </CardTitle>
          <CardDescription>Real-time correlation of multi-vector security events.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Incident ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {incidents.map((incident) => (
                <TableRow key={incident.id}>
                  <TableCell className="font-mono font-medium">{incident.id}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold">{incident.type}</span>
                      <span className="text-xs text-muted-foreground">{incident.source}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={
                      incident.severity === 'critical' ? 'bg-severity-critical' : 
                      incident.severity === 'high' ? 'bg-severity-high' : 
                      incident.severity === 'medium' ? 'bg-severity-medium' : 'bg-severity-low'
                    }>
                      {incident.severity}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      {incident.time}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[10px] uppercase font-bold">
                      {incident.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
