import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface RiskCardProps {
  title: string;
  value: string | number;
  trend?: string;
  icon: LucideIcon;
  severity: "low" | "medium" | "high" | "critical";
  className?: string;
}

export function RiskCard({ title, value, trend, icon: Icon, severity, className }: RiskCardProps) {
  const severityColors = {
    low: "text-severity-low bg-severity-low/10 border-severity-low/20",
    medium: "text-severity-medium bg-severity-medium/10 border-severity-medium/20",
    high: "text-severity-high bg-severity-high/10 border-severity-high/20",
    critical: "text-severity-critical bg-severity-critical/10 border-severity-critical/20",
  };

  const glowStyles = {
    low: "shadow-[0_0_30px_rgba(142,255,142,0.05)] border-l-severity-low",
    medium: "shadow-[0_0_30px_rgba(255,255,0,0.05)] border-l-severity-medium",
    high: "shadow-[0_0_30px_rgba(255,165,0,0.05)] border-l-severity-high",
    critical: "shadow-[0_0_30px_rgba(255,0,0,0.05)] border-l-severity-critical animate-pulse-subtle",
  };

  const isUp = trend?.includes('+');

  return (
    <Card className={cn(
      "overflow-hidden border-l-4 hover-lift group premium-card relative", 
      glowStyles[severity],
      className
    )}>
      {/* Background Radial Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-[40px] rounded-full -mr-16 -mt-16 pointer-events-none" />
      
      <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
        <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">{title}</CardTitle>
        <div className={cn(
          "p-2.5 rounded-xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 border shadow-lg", 
          severityColors[severity]
        )}>
          <Icon className="w-4 h-4" />
        </div>
      </CardHeader>
      <CardContent className="relative z-10">
        <div className="text-3xl font-black font-headline tracking-tighter group-hover:text-white transition-colors">
          {value}
        </div>
        {trend && (
          <div className="flex items-center gap-1.5 mt-2">
            <span className={cn(
              "flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded-md",
              isUp ? "bg-severity-high/10 text-severity-high" : "bg-severity-low/10 text-severity-low"
            )}>
              {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {trend.split(' ')[0]}
            </span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
              {trend.split(' ').slice(1).join(' ')}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}