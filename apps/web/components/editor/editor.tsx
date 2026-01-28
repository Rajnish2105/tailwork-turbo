"use client";

//not using

import { useEffect, useRef, useState } from "react";
import MonacoEditor from "@monaco-editor/react";
import { Code2, Eye, Copy, Download, Settings } from "lucide-react";

export default function Editor() {
  const [code, setCode] = useState(
    `<div class="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-slate-950 to-slate-900 text-white">
  <h1 class="text-5xl font-bold mb-4">
    <span class="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
      Live Preview
    </span>
  </h1>
  <p class="text-xl text-white/60">Edit the code on the left to see changes here</p>
</div>`
  );
  const [copied, setCopied] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!doc) return;

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <script src="https://cdn.tailwindcss.com"></script>
          <link href="https://cdn.jsdelivr.net/npm/daisyui@4.12.14/dist/full.min.css" rel="stylesheet" type="text/css" />
        </head>
        <body class="p-0 h-full w-full m-0">
          ${code}
        </body>
      </html>
    `);
    doc.close();
  }, [code]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full h-screen flex flex-col">
      {/* Main Editor Container */}
      <div className="flex-1 flex overflow-hidden p-x4">
        {/* Left Panel - Code Editor */}
        <div className="w-1/2 flex flex-col rounded overflow-hidden backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl">
          {/* Editor Controls */}
          <div className="bg-slate-900/40 backdrop-blur-sm px-6 py-3 border-b border-white/5 flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-xs font-medium transition-all duration-200 border border-white/10 hover:border-cyan-500/50"
            >
              <Copy className="w-4 h-4" />
              {copied ? "Copied!" : "Copy"}
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-xs font-medium transition-all duration-200 border border-white/10 hover:border-cyan-500/50">
              <Settings className="w-4 h-4" />
              Format
            </button>
          </div>

          {/* Monaco Editor */}
          <div className="flex-1 overflow-hidden">
            <MonacoEditor
              height="100%"
              width="100%"
              defaultLanguage="html"
              value={code}
              onChange={(value) => value !== undefined && setCode(value)}
              theme="vs-dark"
              options={{
                fontSize: 14,
                lineHeight: 22,
                lineNumbersMinChars: 2,
                fontFamily: "JetBrains Mono, Fira Code, monospace",
                fontLigatures: true,
                minimap: { enabled: false },
                automaticLayout: true,
                scrollBeyondLastLine: false,
                wordWrap: "on",
                padding: { top: 12, bottom: 12 },
                autoClosingBrackets: "always",
                autoClosingQuotes: "always",
                autoClosingOvertype: "always",
                suggestOnTriggerCharacters: true,
                scrollbar: {
                  vertical: "auto",
                  horizontal: "auto",
                  useShadows: false,
                },
              }}
            />
          </div>
        </div>

        {/* Right Panel - Live Preview */}
        <div className="w-1/2 flex flex-col rounded overflow-hidden backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl">
          {/* Preview Container */}
          <div className="flex-1 overflow-hidden bg-gradient-to-br from-slate-950 to-slate-900">
            <iframe
              ref={iframeRef}
              className="w-full h-full border-0"
              title="Live Preview"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
