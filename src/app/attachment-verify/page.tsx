"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileSearch, Upload, Loader2, ShieldCheck, AlertTriangle, FileText } from "lucide-react";

export default function AttachmentVerifyPage() {
  const [scanning, setScanning] = useState(false);
  const [file, setFile] = useState<string | null>(null);

  const handleUpload = () => {
    setScanning(true);
    setTimeout(() => setScanning(false), 2500);
  };

  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto">
      <header>
        <h1 className="text-3xl font-headline font-bold">Attachment Verify</h1>
        <p className="text-muted-foreground">Sandboxed execution and heuristic analysis for suspicious files and documents.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Secure File Sandbox</CardTitle>
              <CardDescription>Upload files for automated static and dynamic analysis.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border-2 border-dashed border-border rounded-xl p-16 text-center flex flex-col items-center gap-4 hover:bg-muted/30 transition-colors cursor-pointer">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                  <Upload className="w-8 h-8 text-muted-foreground" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Drop attachment here</h4>
                  <p className="text-sm text-muted-foreground">Supported: PDF, DOCX, ZIP, EXE (Max 100MB)</p>
                </div>
                <Button variant="outline" className="mt-2">Select from Computer</Button>
              </div>

              <Button 
                className="w-full h-12 bg-severity-medium hover:bg-severity-medium/90 text-black font-bold"
                onClick={handleUpload}
                disabled={scanning}
              >
                {scanning ? <Loader2 className="animate-spin mr-2" /> : <FileSearch className="mr-2" />}
                {scanning ? "Detonating in Sandbox..." : "Verify Attachment Safety"}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Analysis Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">YARA Rules Scanned</span>
                <span className="font-mono">1,248</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">AV Engines Engaged</span>
                <span className="font-mono">54</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Heuristic Sensitivity</span>
                <Badge variant="outline" className="text-severity-high border-severity-high/30">Aggressive</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-severity-low/5 border-severity-low/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-severity-low" />
                Safe Handling Tip
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Always inspect documents for embedded macros or hidden scripts before opening on local workstations.
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
