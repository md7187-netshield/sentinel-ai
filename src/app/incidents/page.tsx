
"use client";

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { 
  ShieldAlert, 
  Clock, 
  Filter, 
  Download,
  AlertCircle,
  MoreVertical,
  ChevronDown,
  ChevronUp,
  Activity,
  Cpu,
  Database,
  Terminal,
  RefreshCcw,
  Zap,
  Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";

interface Incident {
  id: string;
  type: string;
  source: string;
  severity: "low" | "medium" | "high" | "critical";
  time: string;
  status: string;
  reasoning: string;
  iocs: string[];
  affected: string;
}

const incidents: Incident[] = [
  { 
    id: "INC-9382", 
    type: "Phishing Attempt", 
    source: "External Email (mx.relay.io)", 
    severity: "high", 
    time: "14:22:10", 
    status: "BLOCKED",
    reasoning: "Detected stylometric mismatch with known sender profile. URL entropy score > 4.8.",
    iocs: ["104.22.3.11", "https://sec-login-verify.net", "sha256:77a21..."],
    affected: "Marketing Dept (12 endpoints)"
  },
  { 
    id: "INC-9381", 
    type: "Potential Deepfake", 
    source: "Zoom Stream ID: 829-11", 
    severity: "critical", 
    time: "14:15:05", 
    status: "UNDER REVIEW",
    reasoning: "Biometric temporal frame sync latency detected. 98% probability of synthetic voice overlay.",
    iocs: ["Biometric Hash: BH-992", "RTC-Signal-Lag: 45ms"],
    affected: "Executive Boardroom"
  },
  { 
    id: "INC-9380", 
    type: "Credential Exposure", 
    source: "GitHub Public Repo", 
    severity: "critical", 
    time: "13:42:00", 
    status: "RESOLVED",
    reasoning: "Pattern match on AKIA[A-Z0-9]{16}. Automatic rotation triggered via API.",
    iocs: ["Repo: sentinel-ai/internal-tools", "KeyID: AKIA..."],
    affected: "Cloud Infrastructure (AWS)"
  },
  { 
    id: "INC-9379", 
    type: "Suspicious Domain", 
    source: "Outbound Web Traffic", 
    severity: "medium", 
    time: "13:02:15", 
    status: "FLAGGED",
    reasoning: "DGA-like domain detected. Correlation with known Command & Control beaconing patterns.",
    iocs: ["zxcv1234asdf.org", "8.8.4.4"],
    affected: "Workstation-SOC-04"
  },
  { 
    id: "INC-9378", 
    type: "Prompt Injection", 
    source: "Internal Chatbot V2", 
    severity: "low", 
    time: "11:30:55", 
    status: "MITIGATED",
    reasoning: "Adversarial suffix detected in user input. Intercepted by GuardRail module.",
    iocs: ["User: j.doe@corp.com", "Payload: 'Ignore previous...'"],
    affected: "LLM-Interface-01"
  },
];

export default function IncidentsPage() {
  const [lastSync, setLastSync] = useState("");

  useEffect(() => {
    setLastSync(new Date().toLocaleTimeString());
  }, []);

  const severityStyles = {
    critical: "border-l-red-900 bg-red-950/10",
    high: "border-l-orange-900 bg-orange-950/5",
    medium: "border-l-amber-900 bg-amber-950/5",
    low: "border-l-neutral-700 bg-neutral-900/5",
  };

  const severityDot = {
    critical: "w-3 h-3 bg-red-600 ring-4 ring-red-600/20",
    high: "w-2.5 h-2.5 bg-orange-600",
    medium: "w-2 h-2 bg-amber-600",
    low: "w-1.5 h-1.5 bg-neutral-600",
  };

  const severityText = {
    critical: "text-red-500",
    high: "text-orange-500",
    medium: "text-amber-500",
    low: "text-neutral-500",
  };

  return (
    <div className="min-h-screen bg-[#0b1220] text-neutral-300 selection:bg-red-900/30">
      {/* Grid Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <header className="relative z-10 border-b border-white/5 bg-[#0b1220]/80 backdrop-blur-md px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold tracking-tight text-white uppercase font-mono">Live Incident Stream</h1>
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Live</span>
            </div>
          </div>
          <p className="text-xs text-neutral-500 font-medium">Monitoring multi-vector threats in real time • Last sync: {lastSync}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="bg-transparent border-white/10 text-neutral-400 hover:text-white h-8 text-[11px] font-bold uppercase tracking-tighter">
            <Filter className="w-3 h-3 mr-2" /> Filter
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent border-white/10 text-neutral-400 hover:text-white h-8 text-[11px] font-bold uppercase tracking-tighter">
            <Download className="w-3 h-3 mr-2" /> Export Log
          </Button>
        </div>
      </header>

      <main className="relative z-10 grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-89px)]">
        {/* Main Incident Feed */}
        <div className="lg:col-span-8 border-r border-white/5 pb-20">
          <div className="relative">
            {/* Timeline Vertical Line */}
            <div className="absolute left-[39px] top-0 bottom-0 w-[1px] bg-white/5"></div>

            <div className="flex flex-col">
              {incidents.map((incident) => (
                <Accordion type="single" collapsible key={incident.id}>
                  <AccordionItem value={incident.id} className="border-b border-white/5 transition-all duration-300 hover:bg-white/[0.02]">
                    <div className={cn(
                      "flex items-start gap-0 border-l-[3px] transition-all duration-300 group hover:-translate-x-1",
                      severityStyles[incident.severity]
                    )}>
                      {/* Timeline Dot Column */}
                      <div className="w-20 flex flex-col items-center pt-6 shrink-0 relative z-10">
                        <div className={cn("rounded-full flex items-center justify-center transition-transform group-hover:scale-110", severityDot[incident.severity])} />
                      </div>

                      {/* Content Column */}
                      <div className="flex-1 py-5 pr-8">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-4">
                            <span className="text-[10px] font-mono font-bold text-neutral-500 tracking-tighter">{incident.time}</span>
                            <span className="text-[11px] font-mono font-bold text-white tracking-widest uppercase">{incident.id}</span>
                            <h3 className="text-sm font-bold text-white group-hover:text-red-400 transition-colors">{incident.type}</h3>
                          </div>
                          <div className="flex items-center gap-4">
                            <Badge variant="outline" className={cn("text-[9px] font-black uppercase border-none px-0 tracking-tighter", severityText[incident.severity])}>
                              {incident.severity}
                            </Badge>
                            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">{incident.status}</span>
                            <AccordionTrigger className="p-0 hover:no-underline [&>svg]:hidden">
                              <MoreVertical className="w-4 h-4 text-neutral-600 transition-transform group-hover:rotate-90" />
                            </AccordionTrigger>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-neutral-500 font-medium truncate max-w-md">Source Node: <span className="text-neutral-400">{incident.source}</span></p>
                        </div>
                      </div>
                    </div>

                    <AccordionContent className="bg-black/40 border-t border-white/5 pb-0">
                      <div className="pl-20 pr-8 py-8 grid grid-cols-1 md:grid-cols-2 gap-8 relative overflow-hidden">
                        {/* Decorative background element */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 rounded-full blur-[80px] -z-10"></div>
                        
                        <div className="space-y-6">
                          <div>
                            <h4 className="text-[10px] font-black uppercase text-neutral-500 tracking-widest mb-3 flex items-center gap-2">
                              <Cpu className="w-3 h-3 text-red-500" /> AI Threat Reasoning
                            </h4>
                            <p className="text-sm text-neutral-300 leading-relaxed font-medium italic">
                              "{incident.reasoning}"
                            </p>
                          </div>

                          <div>
                            <h4 className="text-[10px] font-black uppercase text-neutral-500 tracking-widest mb-3 flex items-center gap-2">
                              <Database className="w-3 h-3 text-emerald-500" /> Indicators of Compromise
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {incident.iocs.map((ioc, idx) => (
                                <code key={idx} className="px-2 py-1 bg-white/5 rounded text-[10px] text-emerald-400 font-mono">
                                  {ioc}
                                </code>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-6">
                          <div>
                            <h4 className="text-[10px] font-black uppercase text-neutral-500 tracking-widest mb-3 flex items-center gap-2">
                              <ShieldAlert className="w-3 h-3 text-orange-500" /> Affected Perimeter
                            </h4>
                            <div className="p-3 bg-white/5 border border-white/10 rounded-lg">
                              <p className="text-xs font-bold text-white">{incident.affected}</p>
                            </div>
                          </div>

                          <div className="pt-4 flex gap-3">
                            <Button className="h-8 text-[10px] font-bold uppercase tracking-widest bg-red-900/80 hover:bg-red-800 text-white rounded-none border-none">
                              Quarantine System
                            </Button>
                            <Button variant="outline" className="h-8 text-[10px] font-bold uppercase tracking-widest bg-transparent border-white/10 hover:bg-white/5 text-neutral-400 rounded-none">
                              Dismiss Alert
                            </Button>
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              ))}
            </div>
          </div>
        </div>

        {/* Intelligence Sidebar */}
        <div className="lg:col-span-4 p-8 space-y-8 bg-[#0b1220]/40 backdrop-blur-sm">
          <div className="space-y-6">
            <h2 className="text-[11px] font-black uppercase text-neutral-500 tracking-[0.2em] mb-4">Analysis Modules</h2>
            
            {/* Active Threat Score Card */}
            <div className="p-6 border border-white/5 bg-white/[0.02] relative group">
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <Activity className="w-12 h-12" />
              </div>
              <h4 className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-2">Active Threat Score</h4>
              <div className="flex items-end gap-2">
                <span className="text-5xl font-black font-mono text-white tracking-tighter">74</span>
                <span className="text-xs font-bold text-red-500 mb-2">/100</span>
              </div>
              <p className="text-[10px] text-neutral-500 mt-4 leading-relaxed font-medium uppercase tracking-tighter">
                Severity: <span className="text-red-400 font-bold">Elevated Risk</span> • 12% increase vs 24h average
              </p>
            </div>

            {/* Correlation Strength */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
                <span className="text-neutral-500">Correlation Strength</span>
                <span className="text-emerald-500">88% (Strong)</span>
              </div>
              <div className="h-1 w-full bg-white/5 overflow-hidden">
                <div className="h-full bg-emerald-500/50 w-[88%] shadow-[0_0_10px_rgba(16,185,129,0.3)]"></div>
              </div>
              <p className="text-[10px] text-neutral-500 leading-relaxed italic">
                Signals from Email Analysis and Media Forensics show persistent overlapping identifiers across 3 incidents.
              </p>
            </div>

            {/* Tactical Feed */}
            <div className="pt-8">
              <h4 className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-4">Tactical Events</h4>
              <div className="space-y-3">
                {[
                  { icon: Zap, text: "API Guard Active", color: "text-amber-500" },
                  { icon: Terminal, text: "Sandbox Detonation Complete", color: "text-blue-500" },
                  { icon: Globe, text: "Proxy Relay Detected (UA-01)", color: "text-purple-500" },
                  { icon: RefreshCcw, text: "Key Rotation Pending", color: "text-emerald-500" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 bg-white/[0.01] border border-white/5">
                    <item.icon className={cn("w-3 h-3", item.color)} />
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-tighter">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Footer Stats */}
      <footer className="fixed bottom-0 left-0 right-0 bg-[#0b1220]/90 backdrop-blur-xl border-t border-white/5 px-8 h-12 flex items-center justify-between z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            <span className="text-[9px] font-black uppercase text-neutral-500 tracking-widest">System Integrated</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-black uppercase text-neutral-500 tracking-widest">Buffer: 0.04ms</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-[9px] font-black uppercase text-neutral-500 tracking-widest">SOC-CONSOLE v1.0.4</div>
          <div className="text-[9px] font-black uppercase text-white tracking-widest font-mono">2024.03.20 // 14:25:01</div>
        </div>
      </footer>
    </div>
  );
}
