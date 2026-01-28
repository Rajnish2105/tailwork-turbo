"use client";

import { useEffect, useRef, useState } from "react";

interface LivePreviewProps {
  iframeRef: React.RefObject<HTMLIFrameElement | null>;
  files: {
    html: string;
    "tailwind.config.js"?: string;
  };
}

export default function LivePreview({ iframeRef, files }: LivePreviewProps) {
  const lastHtml = useRef(files.html);
  const lastConfig = useRef(files["tailwind.config.js"]);

  const updateIframeContent = (iframe: HTMLIFrameElement) => {
    try {
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!doc) return;

      // Always rewrite the entire document to ensure Tailwind reprocesses
      doc.open();
      doc.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <script src="https://cdn.tailwindcss.com"></script> 
            <script>
              ${files["tailwind.config.js"] || ""}
            </script>
          </head>
          <body class="p-0 m-0">
            ${files.html}
          </body>
        </html>
      `);
      doc.close();

      lastHtml.current = files.html;
      lastConfig.current = files["tailwind.config.js"];
    } catch (error) {
      console.error("Error updating iframe content:", error);
    }
  };

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    // Update content whenever files change
    updateIframeContent(iframe);
  }, [files.html, files["tailwind.config.js"]]);

  return (
    <div className="w-full h-full flex flex-col rounded overflow-hidden backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl">
      <div className="flex-1 overflow-hidden bg-white">
        <iframe
          ref={iframeRef}
          className="w-full h-full border-0"
          title="Live Preview"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </div>
  );
}
