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
  ShieldOff
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent 
} from "@/components/ui/chart";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from "recharts";

const threatData = [
  { name: "Mon", value: 12, color: "hsl(var(--severity-low))" },
  { name: "Tue", value: 18, color: "hsl(var(--severity-medium))" },
  { name: "Wed", value: 24, color: "hsl(var(--severity-high))" },
  { name: "Thu", value: 42, color: "hsl(var(--severity-critical))" },
  { name: "Fri", value: 15, color: "hsl(var(--severity-low))" },
  { name: "Sat", value: 8, color: "hsl(var(--severity-low))" },
  { name: "Sun", value: 5, color: "hsl(var(--severity-low))" },
];

export default function Dashboard() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold">Security Dashboard</h1>
          <p className="text-muted-foreground">Real-time threat monitoring and multimodal analysis.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2">
            <Search className="w-4 h-4" />
            Quick Search
          </Button>
          <Button size="sm" className="gap-2 bg-severity-high hover:bg-severity-high/90 text-white">
            <Zap className="w-4 h-4" />
            Active Scan
          </Button>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <RiskCard 
          title="Overall Threat Level" 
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
          title="Deepfake Detection" 
          value="Safe" 
          trend="No active deepfakes" 
          icon={Video} 
          severity="low" 
        />
        <RiskCard 
          title="PII Exposures" 
          value="4" 
          trend="3 mitigated" 
          icon={ShieldOff} 
          severity="critical" 
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-muted-foreground" />
                Threat Intelligence Correlation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={threatData}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} />
                    <YAxis hide />
                    <Tooltip 
                      cursor={{fill: 'hsl(var(--accent))'}} 
                      content={<ChartTooltipContent />}
                    />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {threatData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Behavioral Biometrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Voice Consistency</span>
                    <span className="text-sm font-medium text-severity-low">98% Match</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-1.5">
                    <div className="bg-severity-low h-1.5 rounded-full w-[98%]" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Response Timing</span>
                    <span className="text-sm font-medium text-severity-medium">Delayed</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-1.5">
                    <div className="bg-severity-medium h-1.5 rounded-full w-[65%]" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Prompt Guard Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-2 p-2 rounded-md bg-severity-low/10 border border-severity-low/20">
                    <ShieldCheck className="w-4 h-4 text-severity-low" />
                    <span>Jailbreak patterns minimized</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-md bg-severity-medium/10 border border-severity-medium/20">
                    <Fingerprint className="w-4 h-4 text-severity-medium" />
                    <span>Latent injection detected in 2 inputs</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="lg:col-span-1">
          <IncidentTimeline />
        </div>
      </div>
    </div>
  );
}

function Activity(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}
