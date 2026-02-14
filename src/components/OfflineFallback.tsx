"use client";

import React, { useState, useEffect } from "react";
import { WifiOff, Zap, RefreshCw, ShieldAlert } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

/**
 * OfflineFallback component
 * Monitors network status and displays a full-screen cybersecurity-themed overlay
 * when the user loses internet connection.
 */
export function OfflineFallback() {
  const [isOffline, setIsOffline] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    // Initial check for network status
    if (typeof window !== "undefined") {
      setIsOffline(!navigator.onLine);
    }

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Reset mini-game score when connection returns
  useEffect(() => {
    if (!isOffline) {
      setScore(0);
    }
  }, [isOffline]);

  if (!isOffline) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-background/95 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-500">
      <Card className="max-w-md w-full border-severity-critical/50 shadow-2xl shadow-severity-critical/20 bg-card/80">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 bg-severity-critical/10 rounded-full flex items-center justify-center mb-2 animate-pulse">
            <WifiOff className="w-8 h-8 text-severity-critical" />
          </div>
          <CardTitle className="text-3xl font-headline font-bold tracking-tight text-foreground">
            Connection Lost
          </CardTitle>
          <CardDescription className="text-muted-foreground text-sm">
            The Sentinel link has been severed. Encrypting local cache and awaiting signal restoration.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="p-5 bg-muted/40 rounded-xl border border-border/50 text-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-severity-medium opacity-50" />
            
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-severity-medium mb-3 flex items-center justify-center gap-2">
              <Zap className="w-3.5 h-3.5" />
              Packet Deflector 1.0
            </h4>
            
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              Deflect incoming data fragments to maintain firewall integrity while offline.
            </p>
            
            <div className="text-5xl font-bold font-mono mb-6 text-foreground tracking-tighter tabular-nums">
              {score.toString().padStart(3, '0')}
            </div>
            
            <Button
              className="w-full bg-severity-medium hover:bg-severity-medium/90 text-black font-black uppercase text-xs tracking-widest h-12 transition-all active:scale-[0.98]"
              onClick={() => setScore(s => s + 1)}
            >
              Deflect Fragment
            </Button>
          </div>

          <div className="flex flex-col items-center justify-center gap-3">
            <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-muted-foreground/60">
              <RefreshCw className="w-3 h-3 animate-spin" />
              Auto-Reconnect Protocol Active
            </div>
            
            <div className="flex gap-1">
              {[...Array(3)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-1.5 h-1.5 rounded-full bg-severity-critical animate-bounce" 
                  style={{ animationDelay: `${i * 0.15}s` }} 
                />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Decorative background elements */}
      <div className="absolute top-10 left-10 opacity-10 pointer-events-none">
        <ShieldAlert className="w-32 h-32 text-severity-critical" />
      </div>
      <div className="absolute bottom-10 right-10 opacity-5 pointer-events-none font-mono text-xs whitespace-pre">
        {`[SYSTEM_ALERT]\nSTATUS: DISCONNECTED\nENCRYPTION: ACTIVE\nLOCATION: UNKNOWN`}
      </div>
    </div>
  );
}
