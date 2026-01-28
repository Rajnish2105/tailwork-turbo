export interface FileContent {
  html: string;
  "tailwind.config.js": string;
}

export interface FileStore {
  files: FileContent;
  setFiles: (files: FileContent | ((prev: FileContent) => FileContent)) => void;
  updateFile: (fileName: keyof FileContent, content: string) => void;
  resetFiles: () => void;
}
