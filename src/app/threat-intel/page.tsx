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
  Wifi,
  ChevronRight,
  Info
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

const intelData = [
  { campaign: "Midnight Blizzard Phish", target: "Financial Services", risk: "Critical", actor: "APT29", sightings: 432, technique: "T1566.002" },
  { campaign: "Deepfake CEO Fraud", target: "Enterprise Ops", risk: "High", actor: "Unknown", sightings: 28, technique: "T1566.003" },
  { campaign: "Azure Token Harvester", target: "Tech Startups", risk: "High", actor: "Lapsus$", sightings: 156, technique: "T1528" },
  { campaign: "MFA Exhaustion Flow", target: "Healthcare", risk: "Medium", actor: "Storm-0501", sightings: 890, technique: "T1621" },
];

export default function ThreatIntel() {
  return (
    <div className="min-h-screen bg-[#0b1220] text-neutral-300 selection:bg-red-900/30 font-body">
      {/* Tactical Grid Background */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      
      {/* World Map Overlay (Subtle) */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] bg-[url('https://picsum.photos/seed/map/1920/1080')] bg-cover mix-blend-overlay"></div>

      <header className="relative z-10 border-b border-white/5 bg-[#0b1220]/80 backdrop-blur-md px-8 py-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tighter text-white uppercase font-mono">Threat Intelligence Matrix</h1>
          <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 font-bold mt-1">Global IOC Correlation // MITRE ATT&CK Framework</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[9px] font-black uppercase text-emerald-500 tracking-widest font-mono">Live Feed: Synchronized</span>
          </div>
          <div className="text-[9px] font-black uppercase text-neutral-600 tracking-widest font-mono">Cycle ID: INTEL-99-AX</div>
        </div>
      </header>

      {/* Strategic Intelligence Strip */}
      <section className="relative z-10 border-b border-white/5 bg-black/20 grid grid-cols-2 md:grid-cols-4">
        {[
          { label: "Active Campaigns", value: "14", trend: "+6 Actors", icon: ShieldAlert, color: "text-red-500" },
          { label: "Malicious IOCs (24h)", value: "2,148", trend: "+14% Shift", icon: Database, color: "text-orange-500" },
          { label: "Deepfake Signatures", value: "82", trend: "Executive Targets", icon: Fingerprint, color: "text-amber-500" },
          { label: "MITRE Coverage", value: "89%", trend: "12 Attack Vectors", icon: MapIcon, color: "text-emerald-500" },
        ].map((item, i) => (
          <div key={i} className="px-8 py-6 border-r border-white/5 last:border-r-0 flex flex-col gap-1">
            <span className="text-[10px] font-black uppercase text-neutral-500 tracking-widest flex items-center gap-2">
              <item.icon className={cn("w-3 h-3", item.color)} />
              {item.label}
            </span>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black font-mono text-white tracking-tighter">{item.value}</span>
              <span className="text-[9px] font-bold text-neutral-600 uppercase tracking-tighter">{item.trend}</span>
            </div>
          </div>
        ))}
      </section>

      <main className="relative z-10 grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-180px)]">
        {/* Campaign Correlation Grid */}
        <div className="lg:col-span-8 border-r border-white/5 pb-20">
          <div className="px-8 py-6 border-b border-white/5 bg-white/[0.01]">
            <h2 className="text-[11px] font-black uppercase text-neutral-400 tracking-[0.2em] flex items-center gap-2">
              <TrendingUp className="w-3 h-3 text-orange-500" />
              Campaign Correlation Matrix
            </h2>
          </div>
          
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-white/5 h-12">
                <TableHead className="uppercase text-[9px] font-black text-neutral-600 tracking-widest pl-8">Campaign Identifier</TableHead>
                <TableHead className="uppercase text-[9px] font-black text-neutral-600 tracking-widest">Target Vector</TableHead>
                <TableHead className="uppercase text-[9px] font-black text-neutral-600 tracking-widest">Actor Signature</TableHead>
                <TableHead className="uppercase text-[9px] font-black text-neutral-600 tracking-widest">MITRE ID</TableHead>
                <TableHead className="uppercase text-[9px] font-black text-neutral-600 tracking-widest pr-8">Risk Intensity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {intelData.map((item, i) => (
                <TableRow key={i} className={cn(
                  "group transition-all duration-300 hover:bg-white/[0.03] border-white/5 h-16",
                  item.risk === 'Critical' && "bg-red-500/[0.02]"
                )}>
                  <TableCell className="pl-8 relative">
                    <div className={cn(
                      "absolute left-0 top-0 bottom-0 w-[3px]",
                      item.risk === 'Critical' ? "bg-red-600" : 
                      item.risk === 'High' ? "bg-orange-600" : "bg-amber-600"
                    )} />
                    <div className="font-bold text-xs text-white tracking-tight">{item.campaign}</div>
                    <div className="text-[9px] text-neutral-600 font-mono mt-0.5 uppercase">{item.sightings} Global Sightings</div>
                  </TableCell>
                  <TableCell className="text-[10px] text-neutral-400 font-medium uppercase tracking-tighter">{item.target}</TableCell>
                  <TableCell>
                    <span className="text-[10px] font-mono text-neutral-500 group-hover:text-neutral-300 transition-colors">[{item.actor}]</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5 group/id cursor-pointer">
                      <Zap className="w-2.5 h-2.5 text-amber-500 group-hover/id:scale-125 transition-transform" />
                      <span className="font-mono text-[10px] text-amber-500/80 underline decoration-amber-500/20 underline-offset-4">{item.technique}</span>
                    </div>
                  </TableCell>
                  <TableCell className="pr-8">
                    <div className="flex flex-col gap-1.5 w-24">
                       <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-tighter">
                         <span className={cn(
                           item.risk === 'Critical' ? "text-red-500" : 
                           item.risk === 'High' ? "text-orange-500" : "text-amber-500"
                         )}>{item.risk}</span>
                       </div>
                       <div className="h-1 w-full bg-white/5 overflow-hidden">
                         <div className={cn(
                           "h-full transition-all duration-500",
                           item.risk === 'Critical' ? "bg-red-600 w-[95%]" : 
                           item.risk === 'High' ? "bg-orange-600 w-[75%]" : "bg-amber-600 w-[45%]"
                         )} />
                       </div>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Tactical Intelligence Sidebar */}
        <div className="lg:col-span-4 p-8 space-y-8 bg-[#0b1220]/40 backdrop-blur-sm">
          <div className="space-y-6">
            <h2 className="text-[10px] font-black uppercase text-neutral-500 tracking-[0.2em] flex items-center gap-2">
              <Globe className="w-3 h-3" />
              Monitoring Panels
            </h2>

            {/* Global Heatmap Indicator */}
            <div className="space-y-3">
              <div className="p-4 border border-white/5 bg-white/[0.02]">
                <h4 className="text-[9px] font-black text-neutral-500 uppercase tracking-widest mb-4">Cluster Density Analysis</h4>
                <div className="space-y-4">
                  {[
                    { node: "East Asia Cluster", status: "HIGH LOAD", color: "text-orange-500", bar: "w-[82%]" },
                    { node: "Eastern Europe Nodes", status: "CRITICAL", color: "text-red-500", bar: "w-[94%]" },
                    { node: "North America Relays", status: "STABLE", color: "text-emerald-500", bar: "w-[24%]" },
                  ].map((cluster, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-tighter">
                        <span className="text-neutral-400">{cluster.node}</span>
                        <span className={cluster.color}>{cluster.status}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1 bg-white/5 overflow-hidden">
                          <div className={cn("h-full", cluster.color.replace('text', 'bg'), cluster.bar)} />
                        </div>
                        <div className="flex gap-0.5">
                          {[...Array(4)].map((_, j) => (
                            <div key={j} className={cn("w-1 h-2", j < 2 ? cluster.color.replace('text', 'bg') : "bg-white/5")} />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Intelligence Briefing Card */}
            <div className="space-y-3">
              <h4 className="text-[9px] font-black text-neutral-500 uppercase tracking-widest flex items-center gap-2">
                <Zap className="w-3 h-3 text-amber-500" />
                Latest Intelligence Briefing
              </h4>
              <div className="relative p-5 border border-amber-500/20 bg-amber-500/[0.03] overflow-hidden group">
                <div className="absolute top-0 left-0 bottom-0 w-[4px] bg-amber-600" />
                
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Vulnerability Alert</span>
                    <h5 className="text-xs font-bold text-white mt-1">CVE-2024-8832 // AI Bypass</h5>
                  </div>
                  <Badge variant="outline" className="border-amber-500/30 text-amber-500 text-[9px] h-5 py-0 px-2 font-black uppercase">Urgent</Badge>
                </div>

                <div className="space-y-4">
                   <div>
                     <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                       <Info className="w-2.5 h-2.5" /> Incident Profile
                     </p>
                     <p className="text-[10px] text-neutral-400 leading-relaxed italic">
                       Recursive prompt-injection patterns targeting multimodal email scanners.
                     </p>
                   </div>
                   <div className="pt-2 border-t border-white/5">
                     <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-2">Countermeasures</p>
                     <div className="flex items-center gap-2 text-[10px] font-bold text-neutral-300">
                       <ChevronRight className="w-3 h-3 text-amber-500" />
                       Deploy Pattern-Guard v1.4.2
                     </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Strategic Footer Status */}
      <footer className="fixed bottom-0 left-0 right-0 bg-[#0b1220]/90 backdrop-blur-xl border-t border-white/5 px-8 h-12 flex items-center justify-between z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            <span className="text-[9px] font-black uppercase text-neutral-500 tracking-widest">Global Ingest: Active</span>
          </div>
          <div className="text-[9px] font-black uppercase text-neutral-600 tracking-widest font-mono">
            Uptime: 99.999% // SOC-CORE: STABLE
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-[9px] font-black uppercase text-neutral-500 tracking-widest">Intelligence Matrix v4.2</div>
          <div className="text-[9px] font-black uppercase text-white tracking-widest font-mono tabular-nums">
            2024.03.20 // 14:30:45 UTC
          </div>
        </div>
      </footer>
    </div>
  );
}
