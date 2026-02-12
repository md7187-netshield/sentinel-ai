"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { analyzeBehavioralFraudAudio, AnalyzeBehavioralFraudAudioOutput } from "@/ai/flows/analyze-behavioral-fraud-audio";
import { detectMultimodalDeepfake, DetectMultimodalDeepfakeOutput } from "@/ai/flows/detect-multimodal-deepfake";
import { Loader2, Video, Volume2, ShieldAlert, CheckCircle2, AlertTriangle, FileAudio, FileVideo } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function MediaAnalysis() {
  const [loading, setLoading] = useState(false);
  const [audioResult, setAudioResult] = useState<AnalyzeBehavioralFraudAudioOutput | null>(null);
  const [multimodalResult, setMultimodalResult] = useState<DetectMultimodalDeepfakeOutput | null>(null);

  const [audioFile, setAudioFile] = useState<string | null>(null);

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAudioFile(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const runBehavioralAnalysis = async () => {
    if (!audioFile) return;
    setLoading(true);
    try {
      const res = await analyzeBehavioralFraudAudio({ audioDataUri: audioFile });
      setAudioResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const runMultimodalAnalysis = async () => {
    if (!audioFile) return;
    setLoading(true);
    try {
      const res = await detectMultimodalDeepfake({ mediaDataUri: audioFile });
      setMultimodalResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-headline font-bold">Deepfake & Behavioral Analysis</h1>
          <p className="text-muted-foreground">Real-time analysis of voice, video, and behavioral patterns to detect synthetic identities.</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="border-severity-low text-severity-low bg-severity-low/5">Live Monitoring: Active</Badge>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Input Source</CardTitle>
              <CardDescription>Upload audio or video media for forensic analysis.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center space-y-4 cursor-pointer hover:bg-muted/50 transition-colors relative">
                <Input 
                  type="file" 
                  accept="audio/*,video/*" 
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={handleAudioUpload}
                />
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto">
                  <FileAudio className="w-6 h-6 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium">Drop file here or click to upload</p>
                  <p className="text-xs text-muted-foreground mt-1">MP3, WAV, MP4 supported (Max 50MB)</p>
                </div>
              </div>
              {audioFile && (
                <div className="p-3 bg-muted rounded-md flex items-center justify-between text-xs">
                  <span className="truncate max-w-[150px]">File Loaded Successfully</span>
                  <CheckCircle2 className="w-4 h-4 text-severity-low" />
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Analysis Modes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full justify-start gap-3 h-12"
                onClick={runBehavioralAnalysis}
                disabled={loading || !audioFile}
              >
                <Volume2 className="w-5 h-5 text-severity-medium" />
                Analyze Behavioral Fraud
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start gap-3 h-12"
                onClick={runMultimodalAnalysis}
                disabled={loading || !audioFile}
              >
                <Video className="w-5 h-5 text-severity-high" />
                Deepfake Forensics
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Tabs defaultValue="behavioral">
            <TabsList className="w-full justify-start bg-transparent border-b rounded-none h-auto p-0 mb-6">
              <TabsTrigger value="behavioral" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3">Behavioral Report</TabsTrigger>
              <TabsTrigger value="forensics" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3">Multimodal Forensics</TabsTrigger>
            </TabsList>
            
            <TabsContent value="behavioral">
              {audioResult ? (
                <Card className="border-l-4 border-l-severity-high">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <ShieldAlert className="w-5 h-5 text-severity-high" />
                          Behavioral Fraud Detection
                        </CardTitle>
                        <CardDescription className="mt-1 font-mono">ID: AUDIO-B-9923</CardDescription>
                      </div>
                      <Badge className={audioResult.isFraudulent ? "bg-severity-critical" : "bg-severity-low"}>
                        {audioResult.isFraudulent ? "Potential Fraud" : "Clean"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Confidence</p>
                        <p className="text-2xl font-bold font-headline">{audioResult.confidenceScore}%</p>
                      </div>
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Anomaly Type</p>
                        <p className="text-lg font-medium">{audioResult.isFraudulent ? "High Evasiveness" : "Normal Flow"}</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold mb-2">Behavioral Patterns Analysis</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{audioResult.behavioralPatternsAnalysis}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold mb-2">Explainable Indicators</h4>
                        <div className="flex flex-wrap gap-2">
                          {audioResult.explainableIndicators.map((indicator, i) => (
                            <Badge key={i} variant="secondary" className="text-[10px]">{indicator}</Badge>
                          ))}
                        </div>
                      </div>
                      <div className="p-4 border border-severity-medium/30 bg-severity-medium/5 rounded-lg">
                        <h4 className="text-sm font-semibold text-severity-medium mb-1">Recommendation</h4>
                        <p className="text-sm italic">{audioResult.recommendation}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="p-12 text-center border border-dashed rounded-lg bg-muted/20">
                  <FileAudio className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                  <p className="text-muted-foreground">Upload a file and run "Behavioral Fraud" to see GenAI analysis here.</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="forensics">
              {multimodalResult ? (
                <Card className="border-l-4 border-l-severity-critical">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-severity-critical" />
                        Deepfake Forensics Report
                      </CardTitle>
                      <Badge variant="outline" className="text-severity-critical border-severity-critical uppercase">
                        {multimodalResult.isDeepfake ? "Synthetic Content" : "Human Authenticated"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <h4 className="text-sm font-semibold">Detected Modality Anomalies</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {multimodalResult.anomalies.map((a, i) => (
                          <div key={i} className="p-3 border rounded-md text-sm space-y-1">
                            <div className="flex justify-between">
                              <span className="font-semibold uppercase text-[10px] text-muted-foreground">{a.modality}</span>
                              <Badge variant="destructive" className="h-4 px-1.5 text-[9px]">Anomaly</Badge>
                            </div>
                            <p className="font-medium">{a.anomaly}</p>
                            <p className="text-xs text-muted-foreground">{a.explanation}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="p-4 bg-severity-critical/5 border border-severity-critical/20 rounded-lg">
                      <h4 className="text-sm font-bold text-severity-critical mb-2">Executive Summary</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed italic">{multimodalResult.summary}</p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="p-12 text-center border border-dashed rounded-lg bg-muted/20">
                  <FileVideo className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                  <p className="text-muted-foreground">Upload media and run "Deepfake Forensics" to extract synthetic markers.</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {loading && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-severity-high" />
          <div className="text-center">
            <h3 className="text-xl font-headline font-bold">GenAI Analysis In Progress</h3>
            <p className="text-muted-foreground">Scanning biometric signals and temporal frame consistency...</p>
          </div>
        </div>
      )}
    </div>
  );
}