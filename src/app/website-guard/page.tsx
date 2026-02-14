"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Globe, Search, Loader2, ShieldCheck, ShieldAlert, History } from "lucide-react";

export default function WebsiteGuardPage() {
  const [url, setUrl] = useState("");
  const [scanning, setScanning] = useState(false);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => setScanning(false), 2000);
  };

  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto">
      <header>
        <h1 className="text-3xl font-headline font-bold">Website Guard</h1>
        <p className="text-muted-foreground">Scan URLs for malicious redirects, phishing patterns, and fraudulent certificates.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Site Forensic Scanner</CardTitle>
              <CardDescription>Enter a suspicious URL for multi-vector threat analysis.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    placeholder="https://example-phishing.com" 
                    className="pl-10 h-12"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                  />
                </div>
                <Button 
                  className="h-12 px-8 bg-severity-high hover:bg-severity-high/90" 
                  onClick={handleScan}
                  disabled={scanning || !url}
                >
                  {scanning ? <Loader2 className="animate-spin mr-2" /> : <Search className="mr-2" />}
                  {scanning ? "Crawling..." : "Analyze URL"}
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <Card className="bg-muted/30">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Certificate Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-severity-low">
                    <ShieldCheck className="w-5 h-5" />
                    <span className="font-semibold">N/A</span>
                  </div>
                </CardContent>
             </Card>
             <Card className="bg-muted/30">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Redirect Count</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <History className="w-5 h-5 text-muted-foreground" />
                    <span className="font-semibold text-xl">0</span>
                  </div>
                </CardContent>
             </Card>
          </div>
        </div>

        <div className="lg:col-span-1">
          <Card className="h-full border-dashed">
            <CardHeader>
              <CardTitle className="text-sm">Scan History</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center text-center p-8 text-muted-foreground">
              <History className="w-12 h-12 mb-4 opacity-10" />
              <p className="text-xs">No recent URL scans detected in this session.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
