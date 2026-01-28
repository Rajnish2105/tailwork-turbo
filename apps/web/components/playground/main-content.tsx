"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { FileText, FileCode, Check, X } from "lucide-react";

// states
import { useFileStore } from "@/store/useFilesStore";

// components
import LivePreview from "./live-preivew";
import CodeEditor from "./code-editor";

type FileType = "html" | "tailwind.config.js";

interface MainContentProps {
  activeTab: "preview" | "code";
  setActiveTab: (tab: "preview" | "code") => void;
  selectedFiles: string[];
  pendingChanges?: Record<string, string>;
  onClearPendingChanges: () => void;
}

export default function MainContent({
  activeTab,
  setActiveTab,
  selectedFiles,
  pendingChanges,
  onClearPendingChanges,
}: MainContentProps) {
  const [activeFile, setActiveFile] = useState<FileType>("html");
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const { files, updateFile } = useFileStore();

  // Debug logging
  useEffect(() => {
    console.log("MainContent - pendingChanges:", pendingChanges);
    console.log("MainContent - activeFile:", activeFile);
    console.log("MainContent - files:", files);
  }, [pendingChanges, activeFile, files]);

  const handleCodeChange = (value: string | undefined, fileType: FileType) => {
    if (value !== undefined) {
      updateFile(fileType, value);
    }
  };

  const formatCode = useCallback(
    async (editorRef: any) => {
      if (!editorRef.current) return;

      try {
        await editorRef.current
          .getAction("editor.action.formatDocument")
          ?.run();
        const model = editorRef.current.getModel();
        if (!model) return;

        const formattedValue = model.getValue();
        updateFile(activeFile, formattedValue);
      } catch (error) {
        console.error("Error formatting code:", error);
      }
    },
    [activeFile, updateFile]
  );

  // Accept all pending changes
  const handleAcceptAll = () => {
    if (!pendingChanges) return;

    console.log("Accepting all changes...");
    console.log("Pending changes to apply:", pendingChanges);

    // Update each file with pending changes
    Object.entries(pendingChanges).forEach(([fileName, newCode]) => {
      console.log(`Applying changes to: ${fileName}`);
      console.log(`New code length: ${newCode.length}`);

      // Make sure fileName is a valid FileType
      if (fileName === "html" || fileName === "tailwind.config.js") {
        updateFile(fileName as FileType, newCode);
      }
    });

    // Clear pending changes after a small delay to ensure state updates
    setTimeout(() => {
      onClearPendingChanges();
      console.log("Changes applied and cleared");
    }, 100);
  };

  // Reject all pending changes
  const handleRejectAll = () => {
    console.log("Rejecting all changes...");
    onClearPendingChanges();
  };

  const hasPendingChanges =
    pendingChanges && Object.keys(pendingChanges).length > 0;
  const currentFilePending = hasPendingChanges && pendingChanges[activeFile];

  // Get list of files with pending changes
  const filesWithChanges = hasPendingChanges
    ? (Object.keys(pendingChanges) as FileType[])
    : [];

  console.log("Files with pending changes:", filesWithChanges);

  return (
    <div className="flex-1 flex flex-col bg-slate-250">
      {/* Tab Bar */}
      <div className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="flex items-center h-12 px-6 gap-4">
          {/* Live Preview Tab */}
          <button
            onClick={() => setActiveTab("preview")}
            className={`hover:cursor-pointer flex-shrink-0 h-full transition-all duration-300 px-4 py-2 font-medium text-sm rounded-lg ${
              activeTab === "preview"
                ? "bg-slate-700/60 text-slate-50"
                : "text-slate-400 hover:text-slate-300"
            }`}
            style={{
              flex: activeTab === "code" ? "0 0 25%" : "0 0 50%",
            }}
          >
            live preview
          </button>

          {/* Code Tab */}
          <button
            onClick={() => setActiveTab("code")}
            className={`hover:cursor-pointer flex-shrink-0 h-full transition-all duration-300 px-4 py-2 rounded-lg font-medium text-sm flex items-center justify-between ${
              activeTab === "code"
                ? "bg-slate-700/60 text-slate-50"
                : "text-slate-400 hover:text-slate-300"
            }`}
            style={{
              flex: activeTab === "code" ? "0 0 75%" : "0 0 50%",
              justifyContent: activeTab !== "code" ? "center" : "left",
            }}
          >
            <span>Code</span>

            {activeTab === "code" && (
              <div className="flex items-center gap-2 ml-auto">
                {/* File Tabs */}
                {(["html", "tailwind.config.js"] as FileType[]).map((file) => {
                  const hasChanges = hasPendingChanges && pendingChanges[file];
                  return (
                    <div
                      key={file}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveFile(file);
                        console.log("Switched to file:", file);
                      }}
                      className={`px-4 py-1 text-sm font-medium flex items-center gap-2 border-b-2 relative cursor-pointer ${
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
                      {hasChanges && (
                        <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                      )}
                    </div>
                  );
                })}

                {/* Accept/Reject Buttons */}
                {hasPendingChanges && (
                  <>
                    <div className="w-px h-6 bg-slate-700 mx-2" />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRejectAll();
                      }}
                      className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md bg-red-600/20 text-red-400 hover:bg-red-600/30 border border-red-600/30 transition-colors"
                    >
                      <X className="w-3 h-3" />
                      Reject All
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAcceptAll();
                      }}
                      className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md bg-green-600/20 text-green-400 hover:bg-green-600/30 border border-green-600/30 transition-colors"
                    >
                      <Check className="w-3 h-3" />
                      Accept All ({filesWithChanges.length})
                    </button>
                  </>
                )}
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden bg-slate-950">
        {activeTab === "preview" ? (
          <LivePreview iframeRef={iframeRef} files={files} />
        ) : (
          <CodeEditor
            selectedFiles={selectedFiles}
            files={files}
            activeFile={activeFile}
            onFileChange={setActiveFile}
            onCodeChange={handleCodeChange}
            onFormatCode={formatCode}
            pendingChanges={pendingChanges}
          />
        )}
      </div>
    </div>
  );
}
