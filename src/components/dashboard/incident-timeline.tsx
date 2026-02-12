import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldAlert, Mail, Video, Globe, Key, AlertCircle } from "lucide-react";

const incidents = [
  {
    id: "INC-9382",
    type: "Phishing Attempt",
    source: "External Email",
    severity: "high",
    time: "2 mins ago",
    icon: Mail,
    status: "Automated Block"
  },
  {
    id: "INC-9381",
    type: "Potential Deepfake",
    source: "Zoom Meeting (ID: 829...)",
    severity: "critical",
    time: "15 mins ago",
    icon: Video,
    status: "Investigation Pending"
  },
  {
    id: "INC-9380",
    type: "Credential Exposure",
    source: "GitHub Public Repo",
    severity: "critical",
    time: "42 mins ago",
    icon: Key,
    status: "Access Revoked"
  },
  {
    id: "INC-9379",
    type: "Suspicious Domain",
    source: "https://g00gle-support.com",
    severity: "medium",
    time: "1 hour ago",
    icon: Globe,
    status: "URL Blacklisted"
  },
];

export function IncidentTimeline() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-severity-high" />
          Recent Security Incidents
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {incidents.map((incident) => (
            <div key={incident.id} className="relative pl-6 border-l border-border last:border-0 pb-6 last:pb-0">
              <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-border" />
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <incident.icon className="w-4 h-4 text-muted-foreground" />
                  <span className="font-semibold">{incident.type}</span>
                </div>
                <Badge variant={incident.severity === 'critical' ? 'destructive' : 'secondary'} className="uppercase text-[10px]">
                  {incident.severity}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{incident.source}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{incident.time}</span>
                <span className="px-2 py-0.5 rounded bg-muted text-muted-foreground font-medium">
                  {incident.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}