"use client";

import { useRef, useEffect, useState } from "react";
import { Editor, DiffEditor, OnMount, DiffOnMount } from "@monaco-editor/react";
import { editor } from "monaco-editor";
import ExportDialog from "../editor/ExportDailog";
import FormatButton from "../format-button";

type FileType = "html" | "tailwind.config.js";
type ExportFormat = "pdf" | "jpg" | "jpeg" | "png";
type PageSize = "letter" | "a4";

interface CodeEditorProps {
  selectedFiles: string[];
  files: {
    html: string;
    "tailwind.config.js": string;
  };
  activeFile: FileType;
  onFileChange: (file: FileType) => void;
  onCodeChange: (value: string | undefined, fileType: FileType) => void;
  onFormatCode: (editorRef: any) => void;
  pendingChanges?: Record<string, string>;
}

export default function CodeEditor({
  selectedFiles,
  files,
  activeFile,
  onFileChange,
  onCodeChange,
  onFormatCode,
  pendingChanges,
}: CodeEditorProps) {
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
  const diffEditorRef = useRef<editor.IStandaloneDiffEditor | null>(null);
  const [exportFormat, setExportFormat] = useState<ExportFormat>("png");
  const [pageSize, setPageSize] = useState<PageSize>("a4");

  // Check if there are any pending changes
  const hasPendingChanges =
    pendingChanges && Object.keys(pendingChanges).length > 0;
  const isDiffMode = hasPendingChanges && activeFile in (pendingChanges || {});

  // Debug logging
  useEffect(() => {
    console.log("CodeEditor - isDiffMode:", isDiffMode);
    console.log("CodeEditor - activeFile:", activeFile);
    console.log("CodeEditor - pendingChanges:", pendingChanges);
    console.log(
      "CodeEditor - current file has changes:",
      activeFile in (pendingChanges || {})
    );
  }, [isDiffMode, activeFile, pendingChanges]);

  const handleEditorDidMount: OnMount = (editor) => {
    editorRef.current = editor;
  };

  const handleDiffEditorDidMount: DiffOnMount = (editor) => {
    diffEditorRef.current = editor;
  };

  const handleExport = async () => {
    let res;
    if (exportFormat == "pdf") {
      res = await fetch(`http://localhost:3009/export/pdf`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          html: files["html"],
          tailwindConfig: files["tailwind.config.js"],
        }),
      });
    } else {
      res = await fetch(`http://localhost:3009/export/image`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          html: files["html"],
          tailwindConfig: files["tailwind.config.js"],
          format: exportFormat,
        }),
      });
    }

    if (!res.ok) {
      const text = await res.text(); // try reading the error message
      throw new Error(`HTTP ${res.status} - ${text || res.statusText}`);
    }

    console.log("Export response:", res);

    const blob = await res.blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `report.${exportFormat}`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  // Setup Monaco environment once
  useEffect(() => {
    if (typeof window !== "undefined" && !window.MonacoEnvironment) {
      // @ts-ignore
      window.MonacoEnvironment = {
        getWorker: function (_workerId: string, label: string) {
          return new Worker(
            URL.createObjectURL(
              new Blob(["self.onmessage = () => {}"], {
                type: "text/javascript",
              })
            )
          );
        },
      };
    }
  }, []);

  // Global keydown handler: Ctrl/Cmd+S to format and prevent browser save
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().includes("MAC");
      const modifier = isMac ? e.metaKey : e.ctrlKey;

      // If modifier + S pressed
      if (modifier && (e.key === "s" || e.key === "S")) {
        e.preventDefault();
        if (!isDiffMode) {
          onFormatCode(editorRef);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown as any);
    return () => window.removeEventListener("keydown", onKeyDown as any);
  }, [onFormatCode, isDiffMode]);

  const editorLanguage = activeFile === "html" ? "html" : "javascript";

  // Get the original and modified content for diff view
  const originalContent = files[activeFile];
  const modifiedContent = pendingChanges?.[activeFile] || files[activeFile];

  return (
    <div className="w-full h-full flex flex-col bg-gray-900 text-white relative">
      {/* Diff Mode Banner */}
      {isDiffMode && (
        <div className="flex items-center justify-between px-4 py-2 bg-yellow-900/20 border-b border-yellow-600/30">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
            <span className="text-sm text-yellow-300 font-medium">
              Reviewing Changes for {activeFile}
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-900/50 border border-red-600/50 rounded" />
              <span>Removed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-900/50 border border-green-600/50 rounded" />
              <span>Added</span>
            </div>
          </div>
        </div>
      )}

      {/* Editor Panel */}
      <div className="w-full h-full flex flex-col">
        {/* Editor Controls - Only show in regular mode */}
        {!isDiffMode && (
          <div className="flex items-center gap-2 absolute top-2 right-5 z-50">
            <FormatButton onFormatCode={onFormatCode} editorRef={editorRef} />
            <ExportDialog
              handleExport={handleExport}
              exportFormat={exportFormat}
              setExportFormat={setExportFormat}
              pageSize={pageSize}
              setPageSize={setPageSize}
            />
          </div>
        )}

        <div className="flex-1 overflow-hidden">
          {isDiffMode ? (
            // Diff Editor Component
            <DiffEditor
              height="100%"
              language={editorLanguage}
              original={originalContent}
              modified={modifiedContent}
              onMount={handleDiffEditorDidMount}
              theme="vs-dark"
              key={`diff-${activeFile}-${Date.now()}`} // Force re-render with timestamp
              options={{
                renderSideBySide: false,
                enableSplitViewResizing: false,
                readOnly: true,
                originalEditable: false,
                automaticLayout: true,
                fontSize: 14,
                lineHeight: 20,
                fontFamily: '"JetBrains Mono", "Fira Code", monospace',
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                renderWhitespace: "selection",
                diffWordWrap: "on",
                renderOverviewRuler: true,
                renderIndicators: true,
                renderMarginRevertIcon: true,
              }}
            />
          ) : (
            // Regular Editor Component
            <Editor
              height="100%"
              language={editorLanguage}
              value={files[activeFile]}
              onMount={handleEditorDidMount}
              onChange={(value) => onCodeChange(value, activeFile)}
              theme="vs-dark"
              key={`editor-${activeFile}`}
              options={{
                fontSize: 15,
                lineHeight: 1.5,
                fontFamily: '"JetBrains Mono", "Fira Code", monospace',
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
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
          )}
        </div>
      </div>
    </div>
  );
}
