"use client";

import { useState } from "react";
import Navbar from "@/components/nav";
import ChatSidebar from "@/components/playground/chat-sidebar";
import MainContent from "@/components/playground/main-content";

export default function PlaygroundPage() {
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");
  const [selectedFiles] = useState(["HTML", "TailwindConfig.ts"]);
  const [pendingChanges, setPendingChanges] = useState<
    Record<string, string> | undefined
  >();

  const handlePendingChanges = (changes: Record<string, string>) => {
    console.log("Pending changes received:", Object.keys(changes));
    setPendingChanges(changes);
    // Auto-switch to code tab to show diffs
    setActiveTab("code");
  };

  const clearPendingChanges = () => {
    console.log("Clearing pending changes");
    setPendingChanges(undefined);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="flex flex-col font-sans w-full max-w-400 h-[90vh] rounded-lg overflow-hidden bg-slate-900 shadow-2xl shadow-black/50">
        <Navbar />
        <main className="flex flex-1 overflow-hidden bg-slate-950 text-slate-50 w-full">
          <ChatSidebar onPendingChanges={handlePendingChanges} />
          <MainContent
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            selectedFiles={selectedFiles}
            pendingChanges={pendingChanges}
            onClearPendingChanges={clearPendingChanges}
          />
        </main>
      </div>
    </div>
  );
}
