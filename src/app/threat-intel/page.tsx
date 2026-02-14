
"use client";

import { useState, useMemo } from "react";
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
  Info,
  ChevronRight,
  Maximize2,
  X,
  Target,
  ShieldCheck
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const intelData = [
  { id: "C1", campaign: "Midnight Blizzard", target: "Financial Services", risk: "Critical", actor: "APT29", sightings: 432, technique: "T1566.002", x: 25, y: 30, size: 140 },
  { id: "C2", campaign: "Deepfake CEO Fraud", target: "Enterprise Ops", risk: "High", actor: "Unknown", sightings: 28, technique: "T1566.003", x: 55, y: 20, size: 110 },
  { id: "C3", campaign: "Azure Token Harvester", target: "Financial Services", risk: "High", actor: "Lapsus$", sightings: 156, technique: "T1528", x: 20, y: 60, size: 115 },
  { id: "C4", campaign: "MFA Exhaustion Flow", target: "Healthcare", risk: "Medium", actor: "Storm-0501", sightings: 890, technique: "T1621", x: 75, y: 45, size: 90 },
  { id: "C5", campaign: "Phish-as-a-Service", target: "Tech Startups", risk: "High", actor: "EvilProxy", sightings: 1205, technique: "T1566", x: 45, y: 70, size: 120 },
  { id: "C6", campaign: "Edge Buffer Overflow", target: "Critical Infra", risk: "Critical", actor: "Volt Typhoon", sightings: 45, technique: "T1210", x: 80, y: 15, size: 150 },
];

const sectorColors = {
  "Financial Services": "text-blue-400 border-blue-400/30 bg-blue-400/5",
  "Enterprise Ops": "text-purple-400 border-purple-400/30 bg-purple-400/5",
  "Healthcare": "text-emerald-400 border-emerald-400/30 bg-emerald-400/5",
  "Tech Startups": "text-indigo-400 border-indigo-400/30 bg-indigo-400/5",
  "Critical Infra": "text-red-400 border-red-400/30 bg-red-400/5",
};

export default function ThreatIntel() {
  const [selectedNode, setSelectedNode] = useState<any>(null);

  const riskStyles = {
    Critical: "from-red-600/20 to-red-900/40 border-red-500/50 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.2)]",
    High: "from-orange-600/20 to-orange-900/40 border-orange-500/50 text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.15)]",
    Medium: "from-amber-600/20 to-amber-900/40 border-amber-500/50 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.1)]",
  };

  return (
    <div className="min-h-screen bg-[#050810] text-neutral-300 selection:bg-blue-900/30 font-body overflow-hidden flex flex-col">
      {/* Background Neural Grid */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.05] bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      {/* Header & Strategic Briefing */}
      <header className="relative z-20 border-b border-white/5 bg-[#050810]/80 backdrop-blur-xl px-8 py-4">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-xl font-black tracking-tighter text-white uppercase font-mono flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              Neural Threat Matrix
            </h1>
            <p className="text-[9px] uppercase tracking-[0.4em] text-neutral-500 font-bold mt-1">AI-Correlated Intelligence // Live Stream</p>
          </div>
          <div className="flex gap-8">
            {[
              { label: "Active Nodes", value: "24", icon: Activity },
              { label: "Signal Strength", value: "98.2%", icon: Zap },
            ].map((m, i) => (
              <div key={i} className="flex flex-col items-end">
                <span className="text-[8px] font-black uppercase text-neutral-600 tracking-widest flex items-center gap-1.5">
                  <m.icon className="w-2.5 h-2.5" /> {m.label}
                </span>
                <span className="text-lg font-black font-mono text-white tracking-tighter">{m.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Intelligence Alert Ribbon */}
        <div className="relative h-10 bg-blue-500/5 border border-blue-500/10 rounded flex items-center px-4 overflow-hidden group">
          <div className="absolute inset-y-0 left-0 w-1 bg-blue-500" />
          <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-blue-500/20 to-transparent animate-[scan_3s_linear_infinite]" />
          <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest mr-4 shrink-0 flex items-center gap-2">
            <ShieldAlert className="w-3 h-3" /> Latest Briefing:
          </span>
          <p className="text-[10px] text-neutral-400 font-medium truncate">
            Recursive prompt-injection patterns targeting multimodal scanners detected in Sector-7. Countermeasures deployed.
          </p>
          <button className="ml-auto text-[10px] font-black text-white uppercase tracking-widest hover:text-blue-400 transition-colors">
            Details <ChevronRight className="inline w-3 h-3" />
          </button>
        </div>
      </header>

      <main className="flex-1 relative z-10 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* Main Threat Canvas */}
        <div className="lg:col-span-8 relative bg-black/20 overflow-hidden cursor-crosshair">
          {/* World Map Silhouette Background */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center p-20">
            <svg viewBox="0 0 1000 500" className="w-full h-full text-white fill-current">
              <path d="M150,200 Q200,100 300,150 T450,200 T600,100 T800,200 T900,350 T700,450 T500,400 T300,450 T150,350 Z" />
              <circle cx="280" cy="180" r="10" className="animate-pulse" />
              <circle cx="650" cy="220" r="15" className="animate-pulse" />
              <circle cx="820" cy="300" r="8" className="animate-pulse" />
            </svg>
          </div>

          {/* Connection Lines (SVG) */}
          <svg className="absolute inset-0 pointer-events-none">
            {intelData.map((node, i) => {
              const nextNode = intelData[(i + 1) % intelData.length];
              if (node.target !== nextNode.target) return null;
              return (
                <line
                  key={`${node.id}-${nextNode.id}`}
                  x1={`${node.x}%`}
                  y1={`${node.y}%`}
                  x2={`${nextNode.x}%`}
                  y2={`${nextNode.y}%`}
                  stroke="currentColor"
                  strokeWidth="0.5"
                  className="text-white/10"
                  strokeDasharray="4 4"
                />
              );
            })}
          </svg>

          {/* Threat Nodes */}
          {intelData.map((node) => (
            <div
              key={node.id}
              style={{ left: `${node.x}%`, top: `${node.y}%`, width: node.size, height: node.size }}
              className={cn(
                "absolute -translate-x-1/2 -translate-y-1/2 rounded-full border bg-gradient-to-br transition-all duration-700 cursor-pointer flex flex-col items-center justify-center p-4 text-center group hover:scale-110 animate-[drift_8s_ease-in-out_infinite]",
                riskStyles[node.risk as keyof typeof riskStyles],
                selectedNode?.id === node.id && "ring-4 ring-white/20 scale-110 z-30"
              )}
              onClick={() => setSelectedNode(node)}
            >
              <div className="absolute inset-0 rounded-full animate-pulse-subtle bg-current opacity-5" />
              
              <div className="relative z-10 flex flex-col items-center gap-1">
                <span className="text-[8px] font-black uppercase tracking-tighter opacity-60 mb-1">{node.actor}</span>
                <span className="text-[10px] font-bold leading-tight px-1">{node.campaign}</span>
                <div className="flex items-center gap-1 mt-2">
                  <Badge variant="outline" className="text-[8px] h-4 py-0 px-1 border-white/10 text-white/70">
                    {node.technique}
                  </Badge>
                </div>
              </div>

              {/* Tactic Tags around node (visible on hover) */}
              <div className="absolute -inset-8 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full text-[7px] font-black uppercase bg-black/60 border border-white/10 px-1.5 py-0.5 rounded text-blue-400">Harvesting</div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full text-[7px] font-black uppercase bg-black/60 border border-white/10 px-1.5 py-0.5 rounded text-red-400">Exfiltration</div>
              </div>
            </div>
          ))}

          {/* Node Interaction Panel (Overlay) */}
          {selectedNode && (
            <div className="absolute inset-y-0 right-0 w-96 bg-[#0b1220]/95 backdrop-blur-2xl border-l border-white/10 z-50 animate-in slide-in-from-right duration-500 shadow-2xl">
              <div className="p-8 space-y-8 h-full overflow-y-auto">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[9px] font-black text-neutral-500 uppercase tracking-[0.3em]">Campaign Node</span>
                    <h2 className="text-2xl font-black text-white tracking-tighter mt-1">{selectedNode.campaign}</h2>
                  </div>
                  <button onClick={() => setSelectedNode(null)} className="p-2 hover:bg-white/5 rounded-full text-neutral-500">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 border border-white/5 rounded-lg">
                    <span className="text-[8px] font-bold text-neutral-500 uppercase tracking-widest">Risk Level</span>
                    <p className={cn("text-sm font-black uppercase mt-1", 
                      selectedNode.risk === 'Critical' ? "text-red-500" : "text-orange-500"
                    )}>{selectedNode.risk}</p>
                  </div>
                  <div className="p-4 bg-white/5 border border-white/5 rounded-lg">
                    <span className="text-[8px] font-bold text-neutral-500 uppercase tracking-widest">Sightings</span>
                    <p className="text-sm font-black text-white mt-1">{selectedNode.sightings}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase text-blue-500 tracking-widest flex items-center gap-2">
                    <Target className="w-3 h-3" /> Behavioral Intel
                  </h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-white/[0.02] border border-white/5 rounded-md text-xs leading-relaxed text-neutral-400">
                      Observed shifting from standard phishing to <span className="text-white">dynamic deepfake overlays</span> targeting executive boardroom RTC streams. High correlation with <span className="text-white">APT29</span> infrastructure.
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase text-emerald-500 tracking-widest flex items-center gap-2">
                    <ShieldCheck className="w-3 h-3" /> Countermeasures
                  </h4>
                  <ul className="space-y-2">
                    {[
                      "Deploy Pattern-Guard v1.4.2 to Sector Nodes",
                      "Invalidate Azure Graph API Tokens (Global)",
                      "Enable Real-time Biometric Verification",
                    ].map((step, i) => (
                      <li key={i} className="flex items-start gap-3 text-[10px] text-neutral-400">
                        <ChevronRight className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" />
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <button className="w-full h-12 bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-[0.2em] text-[10px] shadow-lg shadow-blue-500/20 transition-all active:scale-95">
                    Isolate Sector Ingress
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Global Signal Intelligence (Sidebar) */}
        <div className="lg:col-span-4 bg-[#050810]/60 backdrop-blur-md border-l border-white/5 p-8 flex flex-col gap-8 overflow-y-auto">
          <section className="space-y-6">
            <h2 className="text-[10px] font-black uppercase text-neutral-500 tracking-[0.2em] flex items-center gap-2">
              <Globe className="w-3 h-3" /> Global Intensity
            </h2>
            
            <div className="space-y-5">
              {[
                { node: "North America Relays", intensity: 24, status: "STABLE", color: "text-emerald-500" },
                { node: "East Asia Cluster", intensity: 82, status: "SURGE", color: "text-orange-500" },
                { node: "Eastern Europe Nodes", intensity: 94, status: "CRITICAL", color: "text-red-500" },
              ].map((region, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center text-[9px] font-bold uppercase tracking-tighter">
                    <span className="text-neutral-400">{region.node}</span>
                    <span className={region.color}>{region.status}</span>
                  </div>
                  <div className="h-1 w-full bg-white/5 flex gap-1">
                    {[...Array(10)].map((_, j) => (
                      <div 
                        key={j} 
                        className={cn("h-full flex-1", 
                          j < region.intensity / 10 ? region.color.replace('text', 'bg') : "bg-white/5"
                        )} 
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-[10px] font-black uppercase text-neutral-500 tracking-[0.2em] flex items-center gap-2">
              <Target className="w-3 h-3" /> Target Distribution
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(sectorColors).map(([sector, style]) => (
                <div key={sector} className={cn("p-3 border rounded-md text-[9px] font-black uppercase tracking-widest text-center", style)}>
                  {sector.split(' ')[0]}
                </div>
              ))}
            </div>
          </section>

          <section className="mt-auto p-5 border border-white/5 bg-white/[0.02] rounded-lg relative overflow-hidden group">
            <div className="absolute top-0 left-0 bottom-0 w-[3px] bg-blue-500" />
            <h4 className="text-[9px] font-black text-neutral-500 uppercase tracking-widest mb-2">System Status</h4>
            <div className="flex items-center justify-between">
              <div className="text-xs font-mono text-white">SOC-CORE: STABLE</div>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <p className="text-[8px] text-neutral-600 mt-2 font-mono">Last Signal Ingest: 0.04ms ago</p>
          </section>
        </div>
      </main>

      <style jsx global>{`
        @keyframes scan {
          0% { left: -100px; }
          100% { left: 100%; }
        }
        @keyframes drift {
          0%, 100% { transform: translate(-50%, -50%) translate(0, 0); }
          25% { transform: translate(-50%, -50%) translate(5px, -5px); }
          50% { transform: translate(-50%, -50%) translate(-2px, 8px); }
          75% { transform: translate(-50%, -50%) translate(-6px, -2px); }
        }
      `}</style>
    </div>
  );
}

