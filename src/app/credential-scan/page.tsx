"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Key, ShieldAlert, CheckCircle2, Search, Trash2, Clipboard } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const CREDENTIAL_PATTERNS = [
  { name: "AWS Access Key", regex: /AKIA[0-9A-Z]{16}/g, severity: "critical" },
  { name: "GitHub Token", regex: /ghp_[0-9a-zA-Z]{36}/g, severity: "critical" },
  { name: "Email Address", regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, severity: "low" },
  { name: "Credit Card", regex: /\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g, severity: "high" },
  { name: "IPv4 Address", regex: /\b(?:[0-9]{1,3}\.){3}[0-9]{1,3}\b/g, severity: "medium" },
];

export default function CredentialScan() {
  const [inputText, setInputText] = useState("");
  const [findings, setFindings] = useState<any[]>([]);
  const [scanning, setScanning] = useState(false);

  const runScan = () => {
    setScanning(true);
    setTimeout(() => {
      const results: any[] = [];
      CREDENTIAL_PATTERNS.forEach(pattern => {
        const matches = [...inputText.matchAll(pattern.regex)];
        matches.forEach(match => {
          results.push({
            type: pattern.name,
            severity: pattern.severity,
            offset: match.index,
            length: match[0].length,
            // We do not save the actual value for security as per requirements
            meta: `Located at offset ${match.index}`
          });
        });
      });
      setFindings(results);
      setScanning(false);
    }, 800);
  };

  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto">
      <header>
        <h1 className="text-3xl font-headline font-bold">Credential Exposure Detection</h1>
        <p className="text-muted-foreground">Privacy-first scanning for API keys, passwords, and PII in logs, code, or documents.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Source Text</CardTitle>
              <CardDescription>Enter text or paste logs to scan for sensitive exposure.</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea 
                placeholder="Paste content here (API keys, logs, environment variables)..." 
                className="min-h-[350px] font-mono text-sm"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
            </CardContent>
          </Card>
          <div className="flex gap-4">
             <Button 
              className="flex-1 h-12 bg-severity-critical hover:bg-severity-critical/90"
              disabled={scanning || !inputText}
              onClick={runScan}
            >
              {scanning ? <Loader2 className="animate-spin mr-2" /> : <Search className="mr-2" />}
              {scanning ? "Scanning Patterns..." : "Run Compliance Scan"}
            </Button>
            <Button variant="outline" size="icon" className="h-12 w-12" onClick={() => setInputText("")}>
              <Trash2 className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <Card className="h-full flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Findings Log</CardTitle>
                <Badge variant="outline">{findings.length} Anomalies</Badge>
              </div>
              <CardDescription>Zero-knowledge metadata results.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              {findings.length > 0 ? (
                <div className="space-y-3">
                  {findings.map((f, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 border rounded-md bg-muted/30">
                      <div className={`p-1.5 rounded-full mt-0.5 ${
                        f.severity === 'critical' ? 'bg-severity-critical/10 text-severity-critical' :
                        f.severity === 'high' ? 'bg-severity-high/10 text-severity-high' :
                        f.severity === 'medium' ? 'bg-severity-medium/10 text-severity-medium' :
                        'bg-severity-low/10 text-severity-low'
                      }`}>
                        <Key className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-sm">{f.type}</span>
                          <span className="text-[10px] text-muted-foreground font-mono">{f.meta}</span>
                        </div>
                        <Badge variant="outline" className="text-[9px] uppercase h-4 px-1.5">{f.severity}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center text-muted-foreground">
                  {inputText && !scanning && findings.length === 0 ? (
                    <>
                      <CheckCircle2 className="w-12 h-12 text-severity-low mb-4" />
                      <h3 className="font-semibold text-lg text-foreground/70">Scan Complete</h3>
                      <p className="text-sm mt-2">No sensitive patterns detected in provided input.</p>
                    </>
                  ) : (
                    <>
                      <Clipboard className="w-12 h-12 mb-4 opacity-20" />
                      <p className="text-sm max-w-[200px]">Submit text to run the pattern correlation engine.</p>
                    </>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Loader2(props: any) {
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
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}