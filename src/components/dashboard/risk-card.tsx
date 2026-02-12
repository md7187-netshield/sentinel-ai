import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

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
    low: "text-severity-low bg-severity-low/10",
    medium: "text-severity-medium bg-severity-medium/10",
    high: "text-severity-high bg-severity-high/10",
    critical: "text-severity-critical bg-severity-critical/10",
  };

  return (
    <Card className={cn("overflow-hidden border-l-4", {
      "border-l-severity-low": severity === "low",
      "border-l-severity-medium": severity === "medium",
      "border-l-severity-high": severity === "high",
      "border-l-severity-critical": severity === "critical",
    }, className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{title}</CardTitle>
        <div className={cn("p-2 rounded-full", severityColors[severity])}>
          <Icon className="w-4 h-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-headline">{value}</div>
        {trend && (
          <p className="text-xs text-muted-foreground mt-1">
            {trend}
          </p>
        )}
      </CardContent>
    </Card>
  );
}