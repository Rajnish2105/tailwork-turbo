import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Download } from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export default function ExportDialog({
  handleExport,
  exportFormat,
  setExportFormat,
  pageSize,
  setPageSize,
}: {
  handleExport: () => void;
  exportFormat: "pdf" | "jpg" | "jpeg" | "png";
  setExportFormat: (v: "pdf" | "jpg" | "jpeg" | "png") => void;
  pageSize: "letter" | "a4";
  setPageSize: (v: "letter" | "a4") => void;
}) {
  return (
    <Dialog>
      <DialogTrigger className="px-3 py-1.5 text-xs font-medium flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 rounded text-white transition-colors hover:cursor-pointer">
        <Download size={20} />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Export Preview</DialogTitle>
          <DialogDescription>Select export options below.</DialogDescription>
        </DialogHeader>

        <div className="flex items-center gap-4 mt-2">
          <div className="flex items-center justify-between gap-4">
            <label className="text-sm text-gray-700">Export as:</label>
            <Select
              value={exportFormat}
              onValueChange={(v) => setExportFormat(v as any)}
            >
              <SelectTrigger className="w-36">
                <SelectValue placeholder="Format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="jpg">JPG</SelectItem>
                <SelectItem value="jpeg">JPEG</SelectItem>
                <SelectItem value="png">PNG</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between gap-4">
            <label className="text-sm text-gray-700">Page Size:</label>
            <Select
              value={pageSize}
              onValueChange={(v) => setPageSize(v as any)}
            >
              <SelectTrigger className="w-36">
                <SelectValue placeholder="Size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="a4">A4</SelectItem>
                <SelectItem value="letter">Letter</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter className="mt-4">
          <DialogClose className="px-3 py-1.5 text-sm bg-gray-200 rounded hover:cursor-pointer">
            Cancel
          </DialogClose>
          <DialogClose asChild>
            <button
              onClick={handleExport}
              className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded hover:cursor-pointer"
            >
              Export
            </button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
