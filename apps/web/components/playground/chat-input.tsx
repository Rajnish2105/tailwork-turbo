"use client";

import { useState, useRef, useEffect } from "react";

// store
import { useFileStore } from "@/store/useFilesStore";

// icons
import { Send } from "lucide-react";

interface ChatInputProps {
  onSendMessage: (
    message: string,
    files: {
      html: string;
      tailwindConfig: string;
    }
  ) => Promise<{ updated_files: Record<string, string>; explanation: string }>;
}

export default function ChatInput({ onSendMessage }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { files } = useFileStore();

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  const handleSend = async () => {
    if (!message.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const result = await onSendMessage(message, {
        html: files.html,
        tailwindConfig: files["tailwind.config.js"],
      });
      console.log("Generated updates:", Object.keys(result.updated_files));
      // The actual application will be handled by the parent component via diff viewer
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setMessage("");
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-2 flex items-center gap-2 border-t border-slate-700/50">
      {/* Input Field */}
      <div className="flex-1 relative">
        <textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Ask AI to generate code..."
          disabled={isLoading}
          className={`w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-md text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-200 resize-none overflow-hidden ${
            isLoading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          rows={1}
          style={{ maxHeight: "200px" }}
        />
      </div>

      {/* Send Button */}
      <button
        onClick={handleSend}
        disabled={!message.trim() || isLoading}
        className={`p-2 rounded-lg transition-all duration-200 ${
          !message.trim() || isLoading
            ? "text-slate-600 cursor-not-allowed"
            : "text-blue-400 hover:text-blue-300 hover:bg-blue-500/10"
        }`}
        aria-label="Send message"
      >
        {isLoading ? (
          <div className="w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
        ) : (
          <Send size={24} />
        )}
      </button>
    </div>
  );
}
