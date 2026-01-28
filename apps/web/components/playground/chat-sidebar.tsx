"use client";

import { useState, useRef, useEffect } from "react";
import { Brain } from "lucide-react";
import ChatInput from "./chat-input";
import { useFileStore } from "@/store/useFilesStore";

interface Message {
  id: string;
  content: string;
  sender: "user" | "assistant";
  timestamp: Date;
}

interface ChatSidebarProps {
  onPendingChanges: (changes: Record<string, string>) => void;
}

export default function ChatSidebar({ onPendingChanges }: ChatSidebarProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Let's get to work! What would you like to build today?",
      sender: "assistant",
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { files } = useFileStore();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (
    message: string,
    currentFiles: { html: string; tailwindConfig: string }
  ) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content: message,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:8000/api/generate-diff", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          files: {
            html: currentFiles.html,
            tailwindConfig: currentFiles.tailwindConfig,
          },
          instruction: message,
          language: "html",
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to get response");
      }

      const { updated_files, explanation } = await response.json();

      console.log("Received updated_files from backend:", updated_files);
      console.log("Keys in updated_files:", Object.keys(updated_files));

      // Normalize the keys to match your store structure
      const normalizedChanges: Record<string, string> = {};

      Object.entries(updated_files).forEach(([key, value]) => {
        if (key === "html") {
          normalizedChanges["html"] = value as string;
        } else if (key === "tailwindConfig" || key === "tailwind.config.js") {
          // Handle both possible key names from backend
          normalizedChanges["tailwind.config.js"] = value as string;
        }
      });

      console.log("Normalized pending changes:", normalizedChanges);
      console.log("Files affected:", Object.keys(normalizedChanges));

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content:
          explanation +
          '<p class="mt-2 text-blue-300 text-sm italic">✨ Review changes in the code editor. Click Accept All when ready.</p>',
        sender: "assistant",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);

      // Trigger diff view with normalized changes
      onPendingChanges(normalizedChanges);

      return { updated_files: normalizedChanges, explanation };
    } catch (error) {
      console.error("Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          content: `<p>Sorry, I encountered an error:</p><p class="text-red-400">${
            error instanceof Error ? error.message : "Unknown error"
          }</p>`,
          sender: "assistant",
          timestamp: new Date(),
        },
      ]);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col border-r border-slate-800 w-96 flex-shrink-0">
      <div className="p-3 border-b border-slate-700/50">
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-blue-400" />
          <h2 className="font-medium text-slate-200">AI Assistant</h2>
        </div>
      </div>

      <div className="flex-1 custom-scrollbar">
        <div className="space-y-4 p-4">
          {messages.map((message, i) => (
            <div
              key={i}
              className={`flex ${
                message.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[95%] rounded-md p-3 ${
                  message.sender === "user"
                    ? "bg-blue-600/20 text-blue-100"
                    : "bg-slate-800/50 text-slate-200"
                }`}
              >
                <div className="flex items-start gap-2">
                  <div
                    className="prose prose-invert max-w-none text-slate-300"
                    dangerouslySetInnerHTML={{
                      __html: message.content
                        .replace(/<p>/g, '<p class="mb-4">')
                        .replace(
                          /<ul>/g,
                          '<ul class="list-disc list-inside my-1">'
                        )
                        .replace(
                          /<li>/g,
                          '<li class="bg-slate-800 list-none shadow-[inset_0_4px_8px_rgba(0,0,0,0.3)] border-b-2 border-slate-700">'
                        )
                        .replace(
                          /<code>/g,
                          '<code class="bg-slate-700/50 px-1 py-0.5 rounded text-blue-300">'
                        ),
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-center justify-start space-x-2 p-4">
              <div
                className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                style={{ animationDelay: "0ms" }}
              ></div>
              <div
                className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                style={{ animationDelay: "150ms" }}
              ></div>
              <div
                className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                style={{ animationDelay: "300ms" }}
              ></div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <ChatInput onSendMessage={handleSendMessage} />
    </div>
  );
}
