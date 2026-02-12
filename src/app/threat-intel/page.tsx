import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Activity, 
  Database, 
  Map as MapIcon, 
  TrendingUp, 
  ShieldAlert,
  ArrowRight
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";

const intelData = [
  { campaign: "Midnight Blizzard Phish", target: "Financial Services", risk: "Critical", actor: "APT29", sightings: 432 },
  { campaign: "Deepfake CEO Fraud", target: "Enterprise Ops", risk: "High", actor: "Unknown", sightings: 28 },
  { campaign: "Azure Token Harvester", target: "Tech Startups", risk: "High", actor: "Lapsus$", sightings: 156 },
  { campaign: "MFA Exhaustion Flow", target: "Healthcare", risk: "Medium", actor: "Storm-0501", sightings: 890 },
];

export default function ThreatIntel() {
  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto">
      <header>
        <h1 className="text-3xl font-headline font-bold">Centralized Threat Intelligence</h1>
        <p className="text-muted-foreground">Global correlation of Indicators of Compromise (IOC) and MITRE ATT&CK mapping.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-severity-critical/5 border-severity-critical/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-severity-critical uppercase">Active Campaigns</CardTitle>
            <ShieldAlert className="w-4 h-4 text-severity-critical" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground mt-1">4 high-risk actors detected</p>
          </CardContent>
        </Card>
        <Card className="bg-severity-high/5 border-severity-high/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-severity-high uppercase">New IOCs (24h)</CardTitle>
            <Database className="w-4 h-4 text-severity-high" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,842</div>
            <p className="text-xs text-muted-foreground mt-1">Synced from 14 global feeds</p>
          </CardContent>
        </Card>
        <Card className="bg-severity-low/5 border-severity-low/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-severity-low uppercase">MITRE Coverage</CardTitle>
            <MapIcon className="w-4 h-4 text-severity-low" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">82%</div>
            <p className="text-xs text-muted-foreground mt-1">Active monitoring of 42 techniques</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Campaign Correlation Matrix
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Active Campaign</TableHead>
                <TableHead>Primary Target</TableHead>
                <TableHead>Threat Actor</TableHead>
                <TableHead>Sightings</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {intelData.map((item, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{item.campaign}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{item.target}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[10px]">{item.actor}</Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs">{item.sightings}</TableCell>
                  <TableCell>
                    <Badge className={
                      item.risk === 'Critical' ? 'bg-severity-critical' : 
                      item.risk === 'High' ? 'bg-severity-high' : 'bg-severity-medium'
                    }>
                      {item.risk}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <button className="p-1 hover:bg-muted rounded">
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent AI-Model Vulnerabilities</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="p-3 border rounded-md bg-muted/20">
               <div className="flex justify-between mb-1">
                 <span className="text-sm font-semibold">GPT-4o Data Leakage Pattern</span>
                 <Badge variant="destructive" className="h-4 text-[9px]">CRITICAL</Badge>
               </div>
               <p className="text-xs text-muted-foreground">Exploits system-prompt leakage via recursive role confusion.</p>
             </div>
             <div className="p-3 border rounded-md bg-muted/20">
               <div className="flex justify-between mb-1">
                 <span className="text-sm font-semibold">Gemini Flash Multimodal Bypass</span>
                 <Badge variant="outline" className="h-4 text-[9px] border-severity-high text-severity-high">HIGH</Badge>
               </div>
               <p className="text-xs text-muted-foreground">Obfuscated ASCII art injection in image inputs.</p>
             </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Global Deepfake Trends</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Voice Cloning Sightings</span>
              <span className="text-severity-critical font-bold">+242% YTD</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Real-time Video Sync Attacks</span>
              <span className="text-severity-high font-bold">+86% YTD</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">AI-Generated Phishing Precision</span>
              <span className="text-severity-medium font-bold">+120% YTD</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}