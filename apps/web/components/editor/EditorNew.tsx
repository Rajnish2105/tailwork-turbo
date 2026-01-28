"use client";

// notusing

import { useEffect, useRef, useState, useCallback } from "react";
import MonacoEditor, { OnMount } from "@monaco-editor/react";
import { Code2, FileText, FileCode } from "lucide-react";
import ExportDialog from "./ExportDailog";

type Editor = Parameters<OnMount>[0];
type FileType = "html" | "tailwind.config.js";
type ExportFormat = "pdf" | "jpg" | "jpeg" | "png";
type PageSize = "letter" | "a4";

type FileContent = {
  [key in FileType]: string;
};

export default function Editor() {
  // State for file management
  const [activeFile, setActiveFile] = useState<FileType>("html");
  const [exportFormat, setExportFormat] = useState<ExportFormat>("png");
  const [pageSize, setPageSize] = useState<PageSize>("a4");
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const editorRef = useRef<Editor | null>(null);

  const handleEditorDidMount: OnMount = (editor) => {
    editorRef.current = editor;
  };

  // Initialize files with default content
  const [files, setFiles] = useState<FileContent>({
    html: `<div class="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-950 to-slate-900 text-white p-8">
  <h1 class="text-5xl font-bold mb-6 text-center">
    <span class="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
      Welcome to Tailwork
    </span>
  </h1>
  <p class="text-xl text-white/70 text-center max-w-2xl mb-8">
    Start editing the HTML on the left to see live preview here.
    You can also customize the Tailwind configuration in the tailwind.config.js file.
  </p>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
    <div class="bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-sm">
      <h3 class="text-xl font-semibold mb-3 text-blue-400">HTML Editor</h3>
      <p class="text-white/60">Edit your HTML and see live updates in the preview.</p>
    </div>
    <div class="bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-sm">
      <h3 class="text-xl font-semibold mb-3 text-cyan-400">Tailwind Config</h3>
      <p class="text-white/60">Customize your Tailwind theme and plugins.</p>
    </div>
  </div>
</div>`,
    "tailwind.config.js": `/** @type {import('tailwindcss').Config} */
tailwind = {config: {
  content: [
    "./**/*.{html,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3b82f6',
          light: '#60a5fa',
          dark: '#2563eb',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [
    '@tailwindcss/typography',
    '@tailwindcss/forms'
  ],
  }}`,
  });

  // Handle code changes in the editor
  const handleCodeChange = (value: string | undefined) => {
    if (value !== undefined) {
      setFiles((prev) => ({
        ...prev,
        [activeFile]: value,
      }));
    }
  };

  // Handle export functionality
  const handleExport = () => {
    console.log(`Exporting as ${exportFormat} with page size ${pageSize}`);
    // Implement export logic here
  };

  // Format the code
  const formatCode = useCallback(async () => {
    if (!editorRef.current) return;

    try {
      // Format the document using Monaco's built-in formatter
      await editorRef.current.getAction("editor.action.formatDocument")?.run();

      // Get the formatted value
      const model = editorRef.current.getModel();
      if (!model) return;

      const formattedValue = model.getValue();
      setFiles((prev) => ({
        ...prev,
        [activeFile]: formattedValue,
      }));
    } catch (error) {
      console.error("Error formatting code:", error);
    }
  }, [activeFile]);

  // Update iframe when files change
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
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <script src="https://cdn.tailwindcss.com"></script>
          <script>
          // Define Tailwind config before loading CDN script
           ${files["tailwind.config.js"]}
        </script>
        </head>
        <body class="p-0 m-0">
          ${files["html"]}
        </body>
      </html>
    `);
    doc.close();
  }, [files]);

  // Global keydown handler: Ctrl/Cmd+S to format and prevent browser save
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().includes("MAC");
      const modifier = isMac ? e.metaKey : e.ctrlKey;

      // If modifier + S pressed
      if (modifier && (e.key === "s" || e.key === "S")) {
        e.preventDefault();
        formatCode();
      }
    };

    window.addEventListener("keydown", onKeyDown as any);
    return () => window.removeEventListener("keydown", onKeyDown as any);
  }, [formatCode]);

  return (
    <div className="w-full h-screen flex flex-col bg-gray-900 text-white">
      {/* Main Editor Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Editor Panel */}
        <div className="w-1/2 flex flex-col border-r border-gray-700">
          {/* File Tabs */}
          <div className="bg-gray-800 border-b border-gray-700 px-4">
            <div className="flex items-center">
              {(["html", "tailwind.config.js"] as FileType[]).map((file) => (
                <button
                  key={file}
                  onClick={() => setActiveFile(file)}
                  className={`px-4 py-2 text-sm font-medium flex items-center gap-2 border-b-2 ${
                    activeFile === file
                      ? "text-blue-400 border-blue-400 bg-gray-700/50"
                      : "text-gray-400 border-transparent hover:bg-gray-700/30 hover:text-gray-200"
                  }`}
                >
                  {file === "html" ? (
                    <FileCode className="w-4 h-4" />
                  ) : (
                    <FileText className="w-4 h-4" />
                  )}
                  {file}
                </button>
              ))}
              <div className="ml-auto flex items-center gap-2">
                <button
                  onClick={formatCode}
                  className="px-3 py-1.5 text-xs font-medium flex items-center gap-1.5 bg-gray-700 hover:bg-gray-600 rounded text-gray-200 hover:text-white transition-colors"
                >
                  Format
                </button>
                <ExportDialog
                  handleExport={handleExport}
                  exportFormat={exportFormat}
                  setExportFormat={(v) => setExportFormat(v)}
                  pageSize={pageSize}
                  setPageSize={(v) => setPageSize(v)}
                />
              </div>
            </div>
          </div>

          <div className="bg-gray-800 px-4 py-2 flex items-center justify-between border-b border-gray-700">
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <Code2 className="w-4 h-4" />
              {activeFile === "html" ? "HTML" : "Tailwind Config"}
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <MonacoEditor
              onMount={handleEditorDidMount}
              height="100%"
              width="100%"
              language={activeFile === "html" ? "html" : "javascript"}
              value={files[activeFile]}
              onChange={handleCodeChange}
              theme="vs-dark"
              options={{
                fontSize: 12,
                lineHeight: 1.5,
                fontFamily: '"JetBrains Mono", "Fira Code", monospace',
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                // wordWrap: "on",
                padding: { top: 16, bottom: 16 },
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
        <div className="w-1/2 flex flex-col rounded overflow-hidden backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl">
          {/* Preview Container */}
          <div className="flex-1 overflow-hidden bg-gradient-to-br from-slate-950 to-slate-900">
            <iframe
              ref={iframeRef}
              className="w-full h-full border-0"
              title="Live Preview"
              srcDoc={files["html"]}
              sandbox="allow-scripts allow-same-origin"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
