// store/useFilesStore.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { FileContent, FileStore } from "@/types";

const defaultFiles: FileContent = {
  html: `<div class="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-slate-950 to-slate-900 text-white p-8">
  <h1 class="text-5xl font-bold mb-6 text-center">
    <span class="bg-linear-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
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
};

export const useFileStore = create<FileStore>()(
  persist(
    (set) => ({
      files: defaultFiles,
      // Support both direct value and updater function
      setFiles: (filesOrUpdater) =>
        set((state) => ({
          files:
            typeof filesOrUpdater === "function"
              ? filesOrUpdater(state.files)
              : filesOrUpdater,
        })),
      updateFile: (fileName, content) =>
        set((state) => ({
          files: {
            ...state.files,
            [fileName]: content,
          },
        })),
      resetFiles: () => set({ files: defaultFiles }),
    }),
    {
      name: "tailwork-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
