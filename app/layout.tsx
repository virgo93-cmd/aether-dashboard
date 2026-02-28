import React from "react";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";
import { ChatAssistant } from "@/components/ChatAssistant";
import { CommandPalette } from "@/components/CommandPalette"; // 1. Import Search Canggih

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-deep-gray text-white antialiased">
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 bg-[#0A0C0E] p-8 overflow-y-auto">
            <Navbar />
            
            {/* Konten Halaman Utama */}
            <PageTransition>
              {children}
            </PageTransition>
          </main>
        </div>

        {/* 2. Floating AI Assistant */}
        <ChatAssistant />

        {/* 3. Global Command Palette (Ctrl+K) */}
        <CommandPalette />
      </body>
    </html>
  );
}