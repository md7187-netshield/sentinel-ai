"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { analyzePhishingEmail, AnalyzePhishingEmailOutput } from "@/ai/flows/analyze-phishing-email";
import { 
  Loader2, 
  MailWarning, 
  ShieldCheck, 
  AlertCircle, 
  Activity, 
  Terminal, 
  Globe, 
  ShieldAlert,
  Zap,
  Info,
  ChevronRight,
  ExternalLink,
  Lock
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export default function EmailAnalysis() {
  const [content, setContent] = useState("");
  const [headers, setHeaders] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalyzePhishingEmailOutput | null>(null);
  const [activeTab, setActiveTab] = useState("report");

  const handleAnalyze = async () => {
    if (!content) return;
    setLoading(true);
    setResult(null);
    try {
      const output = await analyzePhishingEmail({ emailContent: content, emailHeaders: headers });
      setResult(output);
      setActiveTab("report");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const severityColors = {
    Low: "bg-severity-low text-white",
    Medium: "bg-severity-medium text-black",
    High: "bg-severity-high text-white",
    Critical: "bg-severity-critical text-white",
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
            <MailWarning className="text-severity-high" />
            Email Threat Monitor
          </h1>
          <p className="text-muted-foreground">Real-time forensic ingestion and AI-stylometry detection pipeline.</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="border-severity-low text-severity-low bg-severity-low/5 gap-1.5 py-1">
            <div className="w-2 h-2 rounded-full bg-severity-low animate-pulse" />
            Live Monitoring: ACTIVE
          </Badge>
          <Button variant="outline" size="sm" onClick={() => { setContent(""); setHeaders(""); setResult(null); }}>
            Reset Ingest
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Column */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="premium-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                Ingestion Buffer
              </CardTitle>
              <CardDescription>Paste raw email data for immediate processing.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Body Content</label>
                <Textarea 
                  placeholder="Paste email text/HTML content..." 
                  className="min-h-[250px] font-mono text-xs bg-black/40 border-border/50 focus:border-severity-high/50"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">SMTP Headers (Optional)</label>
                <Textarea 
                  placeholder="Paste headers (SPF, DKIM, Received-From)..." 
                  className="min-h-[120px] font-mono text-[10px] bg-black/40 border-border/50"
                  value={headers}
                  onChange={(e) => setHeaders(e.target.value)}
                />
              </div>

              <Button 
                className="w-full h-12 text-lg font-bold bg-severity-high hover:bg-severity-high/90 text-white shadow-lg shadow-severity-high/20"
                disabled={loading || !content}
                onClick={handleAnalyze}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Zap className="w-5 h-5 mr-2" />}
                {loading ? "PROCESSING..." : "RUN FORENSIC SCAN"}
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-muted/30 border-dashed">
            <CardHeader>
              <CardTitle className="text-sm">Scan Queue Info</CardTitle>
            </CardHeader>
            <CardContent className="text-xs space-y-2 text-muted-foreground">
              <div className="flex justify-between">
                <span>Avg Processing Time</span>
                <span className="font-mono text-white">1.8s</span>
              </div>
              <div className="flex justify-between">
                <span>Engines Engaged</span>
                <span className="font-mono text-white">GenAI v2.5 + YARA</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-7 space-y-6">
          {result ? (
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-muted/50 p-1 mb-4">
                <TabsTrigger value="report" className="data-[state=active]:bg-background">Forensic Report</TabsTrigger>
                <TabsTrigger value="technical" className="data-[state=active]:bg-background">Technical Details</TabsTrigger>
              </TabsList>

              <TabsContent value="report" className="space-y-6">
                <Card className={cn("border-t-4", result.riskScore > 70 ? "border-t-severity-critical" : "border-t-severity-low")}>
                  <CardHeader className="flex flex-row items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className={severityColors[result.classification]}>
                          {result.classification} THREAT
                        </Badge>
                        <span className="text-xs font-mono text-muted-foreground">ID: SOC-{Math.random().toString(36).substr(2, 6).toUpperCase()}</span>
                      </div>
                      <CardTitle className="text-2xl mt-2">Analysis Results</CardTitle>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-black font-mono tracking-tighter">{result.riskScore}</div>
                      <div className="text-[10px] text-muted-foreground font-bold uppercase">Risk Score</div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold uppercase text-muted-foreground">
                        <span>Threat Probability</span>
                        <span>{result.riskScore}%</span>
                      </div>
                      <Progress value={result.riskScore} className="h-2" />
                    </div>

                    <div className="p-4 bg-muted/30 rounded-lg border border-border/50">
                      <h4 className="text-sm font-bold flex items-center gap-2 mb-2">
                        <Info className="w-4 h-4 text-severity-medium" />
                        Executive Summary
                      </h4>
                      <p className="text-sm leading-relaxed italic text-muted-foreground">
                        {result.explanation}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card className="bg-background/50 border-none shadow-none p-3">
                        <h5 className="text-[10px] font-bold text-muted-foreground uppercase mb-2">Behavioral Flags</h5>
                        <div className="flex flex-wrap gap-1.5">
                          {result.behavioralFlags.map((flag, i) => (
                            <Badge key={i} variant="secondary" className="text-[9px] py-0 px-2 bg-severity-medium/10 text-severity-medium border-severity-medium/20">
                              {flag}
                            </Badge>
                          ))}
                        </div>
                      </Card>
                      <Card className="bg-background/50 border-none shadow-none p-3">
                        <h5 className="text-[10px] font-bold text-muted-foreground uppercase mb-2">Primary Intent</h5>
                        <div className="text-sm font-semibold flex items-center gap-2">
                          <Activity className="w-3 h-3" />
                          {result.contentAnalysis.intent}
                        </div>
                      </Card>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-severity-low bg-severity-low/5">
                  <CardHeader>
                    <CardTitle className="text-sm flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-severity-low" />
                      Remediation Steps
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {result.mitigationSteps.map((step, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <ChevronRight className="w-4 h-4 mt-0.5 text-severity-low shrink-0" />
                        {step}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="technical" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg bg-background">
                    <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">SPF</p>
                    <div className="text-sm font-mono flex items-center gap-2">
                      {result.headerAnalysis.spf.toLowerCase().includes('pass') ? <ShieldCheck className="w-3 h-3 text-severity-low"/> : <ShieldAlert className="w-3 h-3 text-severity-critical"/>}
                      {result.headerAnalysis.spf}
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg bg-background">
                    <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">DKIM</p>
                    <div className="text-sm font-mono flex items-center gap-2">
                      {result.headerAnalysis.dkim.toLowerCase().includes('pass') ? <ShieldCheck className="w-3 h-3 text-severity-low"/> : <ShieldAlert className="w-3 h-3 text-severity-critical"/>}
                      {result.headerAnalysis.dkim}
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg bg-background">
                    <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">DMARC</p>
                    <div className="text-sm font-mono flex items-center gap-2">
                      {result.headerAnalysis.dmarc.toLowerCase().includes('pass') ? <ShieldCheck className="w-3 h-3 text-severity-low"/> : <ShieldAlert className="w-3 h-3 text-severity-critical"/>}
                      {result.headerAnalysis.dmarc}
                    </div>
                  </div>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Globe className="w-4 h-4" />
                      URL forensic Extraction
                    </CardTitle>
                    <CardDescription>Links detected and analyzed for redirection safety.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {result.urlForensics.length > 0 ? result.urlForensics.map((url, i) => (
                        <div key={i} className="flex items-center justify-between p-3 border rounded-md bg-muted/20">
                          <div className="space-y-1 overflow-hidden">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono truncate max-w-[300px]">{url.url}</span>
                              <ExternalLink className="w-3 h-3 text-muted-foreground" />
                            </div>
                            <div className="text-[10px] uppercase font-bold text-muted-foreground">{url.threatType}</div>
                          </div>
                          <Badge variant={url.risk === 'Malicious' ? 'destructive' : url.risk === 'Suspicious' ? 'secondary' : 'outline'} className="text-[9px]">
                            {url.risk}
                          </Badge>
                        </div>
                      )) : (
                        <div className="text-center py-8 text-muted-foreground text-sm">No external URLs detected in body content.</div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      Content Stylometry Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground italic leading-relaxed">
                    {result.contentAnalysis.stylometry}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          ) : (
            <Card className="h-full min-h-[500px] flex items-center justify-center border-dashed text-center p-12 bg-muted/5">
              <div className="space-y-6 max-w-sm">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto ring-4 ring-muted/20">
                  <Activity className="w-8 h-8 text-muted-foreground/40" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl">Awaiting Data Stream</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Submit raw email content to begin the SentinelAI forensic processing pipeline.
                  </p>
                </div>
                <div className="flex justify-center gap-2">
                  <Badge variant="outline" className="text-[10px] py-1 px-3">SMTP-INGEST: ON</Badge>
                  <Badge variant="outline" className="text-[10px] py-1 px-3">LLM-SOC: READY</Badge>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
