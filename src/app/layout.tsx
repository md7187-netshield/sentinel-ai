import type {Metadata} from 'next';
import './globals.css';
import {SidebarProvider} from '@/components/ui/sidebar';
import {AppSidebar} from '@/components/layout/app-sidebar';
import {OfflineFallback} from '@/components/OfflineFallback';
import {Toaster} from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'SentinelAI | Advanced Cybersecurity Intelligence',
  description: 'Real-time phishing, deepfake, and credential exposure detection powered by GenAI.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <SidebarProvider>
          <div className="flex min-h-screen w-full relative">
            <AppSidebar />
            <main className="flex-1 overflow-auto">
              {children}
            </main>
            {/* Global Offline Fallback Overlay */}
            <OfflineFallback />
          </div>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
