import { Settings } from "lucide-react";
import { Button } from "./ui/button";

export default function FormatButton({
  onFormatCode,
  editorRef,
}: {
  onFormatCode: (editorRef: any) => void;
  editorRef: any;
}) {
  return (
    <Button
      onClick={() => onFormatCode(editorRef)}
      className="px-3 py-1.5 text-xs font-medium flex items-center gap-1.5 bg-gray-700 hover:bg-gray-600 rounded text-gray-200 hover:text-white transition-colors"
    >
      <Settings />
    </Button>
  );
}
