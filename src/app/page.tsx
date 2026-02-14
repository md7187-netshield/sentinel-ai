"use client";

import { RiskCard } from "@/components/dashboard/risk-card";
import { IncidentTimeline } from "@/components/dashboard/incident-timeline";
import { 
  ShieldCheck, 
  AlertTriangle, 
  Mail, 
  Video, 
  Fingerprint, 
  Lock,
  Search,
  Zap,
  ShieldOff,
  Activity,
  ArrowUpRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  type ChartConfig
} from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis, Cell, ResponsiveContainer, Area, AreaChart } from "recharts";
import { Badge } from "@/components/ui/badge";

const threatData = [
  { name: "Mon", value: 12, color: "hsl(var(--severity-low))" },
  { name: "Tue", value: 18, color: "hsl(var(--severity-medium))" },
  { name: "Wed", value: 24, color: "hsl(var(--severity-high))" },
  { name: "Thu", value: 42, color: "hsl(var(--severity-critical))" },
  { name: "Fri", value: 15, color: "hsl(var(--severity-low))" },
  { name: "Sat", value: 8, color: "hsl(var(--severity-low))" },
  { name: "Sun", value: 5, color: "hsl(var(--severity-low))" },
];

const chartConfig = {
  value: {
    label: "Threats",
  },
} satisfies ChartConfig;

export default function Dashboard() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto min-h-screen relative overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-headline font-bold tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
            Intelligence Center
          </h1>
          <p className="text-muted-foreground text-lg">System-wide threat correlation and real-time biometric analysis.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="lg" className="gap-2 bg-white/5 border-white/10 hover:bg-white/10 px-6">
            <Search className="w-4 h-4" />
            Global Search
          </Button>
          <Button size="lg" className="gap-2 bg-severity-high hover:bg-severity-high/90 text-white shadow-xl shadow-severity-high/20 px-6 font-bold">
            <Zap className="w-4 h-4" />
            Live Scan
          </Button>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <RiskCard 
          title="Security Posture" 
          value="Elevated" 
          trend="+12% from last hour" 
          icon={AlertTriangle} 
          severity="high" 
        />
        <RiskCard 
          title="Phishing Blocks" 
          value="1,248" 
          trend="82 today" 
          icon={Mail} 
          severity="medium" 
        />
        <RiskCard 
          title="Biometric Integrity" 
          value="Optimal" 
          trend="All signals human" 
          icon={Video} 
          severity="low" 
        />
        <RiskCard 
          title="Data Leaks" 
          value="4" 
          trend="Critical risk detected" 
          icon={ShieldOff} 
          severity="critical" 
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="premium-card relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl flex items-center gap-3">
                  <Activity className="w-5 h-5 text-analysis-cyan" />
                  Threat Event Correlation
                </CardTitle>
                <CardDescription>Consolidated multi-vector intrusion attempts</CardDescription>
              </div>
              <Badge variant="secondary" className="bg-white/5 hover:bg-white/10 cursor-pointer">
                Last 7 Days <ArrowUpRight className="w-3 h-3 ml-1" />
              </Badge>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[320px] w-full">
                <BarChart data={threatData} margin={{ top: 20 }}>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} 
                  />
                  <YAxis hide />
                  <ChartTooltip 
                    cursor={{fill: 'rgba(255,255,255,0.05)', radius: 8}} 
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Bar dataKey="value" radius={[6, 6, 6, 6]} barSize={40}>
                    {threatData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.color} 
                        className="transition-all duration-500 hover:opacity-80"
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="premium-card hover-lift">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Fingerprint className="w-4 h-4 text-ai-purple" />
                  Biometric Signals
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Voice Consistency</span>
                    <span className="font-mono text-severity-low font-bold">98.4%</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-severity-low/50 to-severity-low h-full w-[98.4%] rounded-full shadow-[0_0_10px_rgba(142,255,142,0.3)]" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Temporal Frame Sync</span>
                    <span className="font-mono text-severity-medium font-bold">Delayed</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-severity-medium/50 to-severity-medium h-full w-[65%] rounded-full shadow-[0_0_10px_rgba(255,255,0,0.2)]" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="premium-card hover-lift">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lock className="w-4 h-4 text-secure-emerald" />
                  Prompt Shield
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-xl bg-severity-low/5 border border-severity-low/10 flex items-start gap-3 transition-colors hover:bg-severity-low/10">
                  <ShieldCheck className="w-5 h-5 text-severity-low shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold">Zero Jailbreaks</p>
                    <p className="text-xs text-muted-foreground">No adversarial overrides in the last 24h.</p>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-severity-medium/5 border border-severity-medium/10 flex items-start gap-3 transition-colors hover:bg-severity-medium/10">
                  <ShieldOff className="w-5 h-5 text-severity-medium shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold">2 Latent Risks</p>
                    <p className="text-xs text-muted-foreground">Possible indirect injections intercepted.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="lg:col-span-1 h-full">
          <IncidentTimeline />
        </div>
      </div>
    </div>
  );
}