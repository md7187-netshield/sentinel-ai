"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { analyzePhishingEmail, AnalyzePhishingEmailOutput } from "@/ai/flows/analyze-phishing-email";
import { Loader2, MailWarning, ShieldCheck, AlertCircle, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function EmailAnalysis() {
  const [content, setContent] = useState("");
  const [headers, setHeaders] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalyzePhishingEmailOutput | null>(null);

  const handleAnalyze = async () => {
    if (!content) return;
    setLoading(true);
    try {
      const output = await analyzePhishingEmail({ emailContent: content, emailHeaders: headers });
      setResult(output);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto">
      <header>
        <h1 className="text-3xl font-headline font-bold">Phishing Email Analysis</h1>
        <p className="text-muted-foreground">Analyze stylometry, urgency, and technical markers for AI-generated phishing.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Email Content</CardTitle>
              <CardDescription>Paste the full body of the suspected phishing email.</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea 
                placeholder="Paste email text here..." 
                className="min-h-[300px] font-mono text-sm"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Technical Headers (Optional)</CardTitle>
              <CardDescription>Include SPF, DKIM, and DMARC results for deeper analysis.</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea 
                placeholder="Paste SMTP headers here..." 
                className="min-h-[150px] font-mono text-xs"
                value={headers}
                onChange={(e) => setHeaders(e.target.value)}
              />
            </CardContent>
          </Card>

          <Button 
            className="w-full h-12 text-lg font-semibold bg-severity-high hover:bg-severity-high/90"
            disabled={loading || !content}
            onClick={handleAnalyze}
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <MailWarning className="w-5 h-5 mr-2" />}
            {loading ? "Analyzing Intent..." : "Run Threat Analysis"}
          </Button>
        </div>

        <div className="space-y-6">
          {result ? (
            <>
              <Card className="overflow-hidden border-2 border-border">
                <CardHeader className="bg-muted/50 border-b">
                  <div className="flex items-center justify-between">
                    <CardTitle>Analysis Result</CardTitle>
                    <Badge variant={result.riskScore > 70 ? "destructive" : "outline"} className="text-lg px-4 py-1">
                      Risk Score: {result.riskScore}/100
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">AI Explanation</h4>
                    <p className="text-sm leading-relaxed">{result.explanation}</p>
                  </div>

                  <Progress value={result.riskScore} className="h-2" />

                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Phishing Indicators</h4>
                    <div className="flex flex-wrap gap-2">
                      {result.aiPhishingIndicators.map((indicator, i) => (
                        <Badge key={i} variant="secondary" className="bg-severity-medium/10 text-severity-medium border-severity-medium/20 py-1">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          {indicator}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-severity-low" />
                    Recommended Remediation
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm">
                  <ul className="list-disc pl-4 space-y-2 text-muted-foreground">
                    <li>Report to internal security operations center (SOC).</li>
                    <li>Blacklist the sender domain and IP addresses detected in headers.</li>
                    <li>Initiate a password reset for the recipient as a precaution.</li>
                  </ul>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="h-full flex items-center justify-center border-dashed text-center p-12">
              <div className="space-y-4 max-w-xs">
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto">
                  <Info className="w-6 h-6 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-lg">No Analysis Active</h3>
                <p className="text-sm text-muted-foreground">Submit email content on the left to begin the GenAI threat correlation process.</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}