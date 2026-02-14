"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Settings, User, Bell, Shield, Key, Zap } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="p-8 space-y-8 max-w-4xl mx-auto">
      <header>
        <h1 className="text-3xl font-headline font-bold">System Settings</h1>
        <p className="text-muted-foreground">Configure your security profile and global detection parameters.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <nav className="flex flex-col gap-1">
            <Button variant="secondary" className="justify-start gap-2">
              <User className="w-4 h-4" />
              Profile
            </Button>
            <Button variant="ghost" className="justify-start gap-2">
              <Bell className="w-4 h-4" />
              Notifications
            </Button>
            <Button variant="ghost" className="justify-start gap-2">
              <Shield className="w-4 h-4" />
              Security
            </Button>
            <Button variant="ghost" className="justify-start gap-2">
              <Key className="w-4 h-4" />
              API Access
            </Button>
          </nav>
        </div>

        <div className="md:col-span-3 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>General Profile</CardTitle>
              <CardDescription>Public identity for incident reporting.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input defaultValue="Admin User" />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input defaultValue="admin@sentinelai.io" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Threat Detection</CardTitle>
              <CardDescription>Control the sensitivity of GenAI analysis modules.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-0.5">
                  <Label className="text-base">Real-time Deepfake Scanning</Label>
                  <p className="text-sm text-muted-foreground">Analyze live meeting audio for synthetic patterns.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-0.5">
                  <Label className="text-base">Phishing Stylometry</Label>
                  <p className="text-sm text-muted-foreground">Detect AI-generated email writing styles.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-0.5">
                  <Label className="text-base">Prompt Guard Active Blocking</Label>
                  <p className="text-sm text-muted-foreground">Automatically intercept detected jailbreak attempts.</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-3">
            <Button variant="outline">Discard Changes</Button>
            <Button className="bg-severity-high hover:bg-severity-high/90">Save Settings</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
