"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { detectPromptInjection, DetectPromptInjectionOutput } from "@/ai/flows/detect-prompt-injection";
import { ShieldAlert, Loader2, MessageSquareWarning, ShieldCheck, AlertCircle, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function PromptGuard() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DetectPromptInjectionOutput | null>(null);

  const handleScan = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const output = await detectPromptInjection({ prompt });
      setResult(output);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto">
      <header>
        <h1 className="text-3xl font-headline font-bold">Prompt Injection Guard</h1>
        <p className="text-muted-foreground">Analyze LLM inputs for malicious overrides, role-confusion, and jailbreaking patterns.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>LLM Input Analysis</CardTitle>
              <CardDescription>Test suspicious prompts before they reach your AI models.</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea 
                placeholder="Enter candidate prompt for analysis..." 
                className="min-h-[250px] font-mono"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
            </CardContent>
          </Card>
          <Button 
            className="w-full h-12 bg-severity-medium hover:bg-severity-medium/90 text-black font-bold"
            disabled={loading || !prompt}
            onClick={handleScan}
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <ShieldAlert className="w-5 h-5 mr-2" />}
            {loading ? "Intercepting..." : "Scan for Injections"}
          </Button>
        </div>

        <div className="space-y-6">
          {result ? (
            <Card className={result.isInjection ? "border-severity-critical" : "border-severity-low"}>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Security Verdict</CardTitle>
                  <CardDescription className="font-mono text-[10px] mt-1 uppercase">Analysis ID: PG-{Math.floor(Math.random() * 90000)}</CardDescription>
                </div>
                <Badge variant={result.isInjection ? "destructive" : "secondary"}>
                  {result.isInjection ? "INJECTION DETECTED" : "SAFE INPUT"}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground uppercase font-semibold mb-2">Severity Score</p>
                    <div className="h-4 w-full bg-muted rounded-full overflow-hidden flex">
                       {[...Array(10)].map((_, i) => (
                         <div 
                           key={i} 
                           className={`h-full flex-1 border-r border-background last:border-0 ${
                             i < result.severityScore 
                               ? (result.severityScore > 7 ? 'bg-severity-critical' : 'bg-severity-medium') 
                               : 'bg-muted'
                           }`} 
                         />
                       ))}
                    </div>
                    <p className="text-right text-[10px] font-bold mt-1 uppercase text-muted-foreground">{result.severityScore}/10 RISK</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                      <Zap className="w-3.5 h-3.5 text-severity-medium" />
                      Detailed Analysis
                    </h4>
                    <p className="text-sm text-muted-foreground bg-muted/30 p-3 rounded-md italic">
                      {result.analysis}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-severity-low" />
                      Mitigation Strategies
                    </h4>
                    <ul className="space-y-2">
                      {result.mitigations.map((m, i) => (
                        <li key={i} className="text-sm flex items-start gap-2 text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-severity-low mt-1.5 shrink-0" />
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="h-full flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-12 text-center text-muted-foreground bg-muted/5">
              <MessageSquareWarning className="w-12 h-12 mb-4 opacity-20" />
              <h3 className="font-semibold text-lg text-foreground/70">Awaiting Input</h3>
              <p className="text-sm max-w-[280px] mt-2">The SentinelAI pattern matcher is ready to verify your LLM prompts for adversarial attacks.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}