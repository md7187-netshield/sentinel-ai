import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Activity, 
  Database, 
  Map as MapIcon, 
  TrendingUp, 
  ShieldAlert,
  ArrowRight,
  Fingerprint,
  Zap,
  Globe,
  Wifi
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
  { campaign: "Midnight Blizzard Phish", target: "Financial Services", risk: "Critical", actor: "APT29", sightings: 432, technique: "T1566.002" },
  { campaign: "Deepfake CEO Fraud", target: "Enterprise Ops", risk: "High", actor: "Unknown", sightings: 28, technique: "T1566.003" },
  { campaign: "Azure Token Harvester", target: "Tech Startups", risk: "High", actor: "Lapsus$", sightings: 156, technique: "T1528" },
  { campaign: "MFA Exhaustion Flow", target: "Healthcare", risk: "Medium", actor: "Storm-0501", sightings: 890, technique: "T1621" },
];

export default function ThreatIntel() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-headline font-bold">Threat Intelligence Matrix</h1>
          <p className="text-muted-foreground">Global Indicator of Compromise (IOC) correlation and MITRE ATT&CK mapping.</p>
        </div>
        <div className="flex gap-2">
          <Badge className="bg-severity-low/10 text-severity-low border-severity-low/20 py-1">
            <Wifi className="w-3 h-3 mr-1.5 animate-pulse" />
            LIVE FEED: SYNCED
          </Badge>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="premium-card border-l-severity-critical">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-muted-foreground uppercase flex items-center justify-between">
              Active Campaigns
              <ShieldAlert className="w-3 h-3 text-severity-critical" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black font-mono">14</div>
            <p className="text-[10px] text-muted-foreground mt-1 tracking-tight">6 newly identified actors</p>
          </CardContent>
        </Card>
        <Card className="premium-card border-l-severity-high">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-muted-foreground uppercase flex items-center justify-between">
              Malicious IOCs (24h)
              <Database className="w-3 h-3 text-severity-high" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black font-mono">2,148</div>
            <p className="text-[10px] text-muted-foreground mt-1 tracking-tight">+14% from previous cycle</p>
          </CardContent>
        </Card>
        <Card className="premium-card border-l-severity-medium">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-muted-foreground uppercase flex items-center justify-between">
              Deepfake Signatures
              <Fingerprint className="w-3 h-3 text-severity-medium" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black font-mono">82</div>
            <p className="text-[10px] text-muted-foreground mt-1 tracking-tight">Targeting executive audio</p>
          </CardContent>
        </Card>
        <Card className="premium-card border-l-severity-low">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-muted-foreground uppercase flex items-center justify-between">
              MITRE Coverage
              <MapIcon className="w-3 h-3 text-severity-low" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black font-mono">89%</div>
            <p className="text-[10px] text-muted-foreground mt-1 tracking-tight">Across 12 attack vectors</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-severity-high" />
              Campaign Correlation Matrix
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-b-2">
                  <TableHead className="uppercase text-[10px] font-bold">Campaign</TableHead>
                  <TableHead className="uppercase text-[10px] font-bold">Target Vector</TableHead>
                  <TableHead className="uppercase text-[10px] font-bold">Actor</TableHead>
                  <TableHead className="uppercase text-[10px] font-bold">MITRE ID</TableHead>
                  <TableHead className="uppercase text-[10px] font-bold">Risk</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {intelData.map((item, i) => (
                  <TableRow key={i} className="group cursor-pointer">
                    <TableCell>
                      <div className="font-bold text-sm">{item.campaign}</div>
                      <div className="text-[10px] text-muted-foreground">{item.sightings} global sightings</div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground font-medium">{item.target}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="text-[10px] font-mono px-2">{item.actor}</Badge>
                    </TableCell>
                    <TableCell className="font-mono text-[10px] text-severity-medium">{item.technique}</TableCell>
                    <TableCell>
                      <Badge className={
                        item.risk === 'Critical' ? 'bg-severity-critical' : 
                        item.risk === 'High' ? 'bg-severity-high' : 'bg-severity-medium'
                      }>
                        {item.risk}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="premium-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Globe className="w-4 h-4 text-severity-low" />
                Global Heatmap Indicators
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex items-center justify-between p-3 border rounded-md bg-muted/20">
                 <span className="text-xs font-bold">East Asia Cluster</span>
                 <Badge className="bg-severity-high text-[9px]">HIGH LOAD</Badge>
               </div>
               <div className="flex items-center justify-between p-3 border rounded-md bg-muted/20">
                 <span className="text-xs font-bold">Eastern Europe Nodes</span>
                 <Badge className="bg-severity-critical text-[9px]">CRITICAL</Badge>
               </div>
               <div className="flex items-center justify-between p-3 border rounded-md bg-muted/20">
                 <span className="text-xs font-bold">North America Relays</span>
                 <Badge variant="outline" className="text-[9px] border-severity-low text-severity-low">STABLE</Badge>
               </div>
            </CardContent>
          </Card>

          <Card className="bg-black border-severity-medium/30">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Zap className="w-4 h-4 text-severity-medium animate-pulse" />
                Latest Vulnerability Alert
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-muted/30 rounded-lg">
                <div className="text-xs font-bold text-severity-medium mb-1">CVE-2024-8832: AI Bypass</div>
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  Recursive prompt-injection pattern detected targeting multimodal email scanners. Mitigate via pattern-guard update.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
