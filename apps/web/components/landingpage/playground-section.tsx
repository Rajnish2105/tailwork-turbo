import { Button } from "@/components/ui/button";
import { Play, ArrowRight } from "lucide-react";
import Link from "next/link";

export function PlaygroundSection() {
  return (
    <section className="py-24 px-4 relative">
      <div className="w-[90%] max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 mb-6">
            <Play className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-slate-300 font-medium">
              Interactive Testing
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-balance bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Preview in the playground
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto text-balance leading-relaxed">
            Test your HTML and TailwindCSS in real-time. See exactly how your
            images and PDFs will look before making API calls.
          </p>
        </div>

        {/* Playground preview */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          {/* Toolbar */}
          <div className="border-b border-white/10 px-6 py-4 flex items-center justify-between bg-white/5">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="text-sm text-slate-400 font-mono">
                playground.tsx
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                className="bg-white/5 border-white/20 text-white hover:bg-white/10"
              >
                HTML
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="bg-white/5 border-white/20 text-white hover:bg-white/10"
              >
                Preview
              </Button>
              <Button
                size="sm"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400"
              >
                <Play className="w-3 h-3 mr-1" />
                Render
              </Button>
            </div>
          </div>

          {/* Split view */}
          <div className="grid lg:grid-cols-2">
            {/* Code editor */}
            <div className="p-6 bg-slate-950/50 border-r border-white/10">
              <pre className="text-sm font-mono overflow-x-auto">
                <code>
                  <span className="text-slate-400">{"<"}div</span>{" "}
                  <span className="text-cyan-400">className</span>
                  <span className="text-white">=</span>
                  <span className="text-green-400">
                    "w-full h-64 bg-gradient-to-r
                  </span>
                  {"\n"}
                  <span className="text-green-400">
                    {"  "}from-blue-500 to-purple-600
                  </span>
                  {"\n"}
                  <span className="text-green-400">
                    {"  "}rounded-lg p-8 text-white"
                  </span>
                  <span className="text-slate-400">{">"}</span>
                  {"\n"}
                  {"  "}
                  <span className="text-slate-400">{"<"}h1</span>{" "}
                  <span className="text-cyan-400">className</span>
                  <span className="text-white">=</span>
                  <span className="text-green-400">"text-4xl font-bold"</span>
                  <span className="text-slate-400">{">"}</span>
                  {"\n"}
                  {"    "}
                  <span className="text-white">Hello World</span>
                  {"\n"}
                  {"  "}
                  <span className="text-slate-400">
                    {"</"}h1{">"}
                  </span>
                  {"\n"}
                  {"  "}
                  <span className="text-slate-400">{"<"}p</span>{" "}
                  <span className="text-cyan-400">className</span>
                  <span className="text-white">=</span>
                  <span className="text-green-400">"text-lg mt-2"</span>
                  <span className="text-slate-400">{">"}</span>
                  {"\n"}
                  {"    "}
                  <span className="text-white">
                    Generated with TailRender API
                  </span>
                  {"\n"}
                  {"  "}
                  <span className="text-slate-400">
                    {"</"}p{">"}
                  </span>
                  {"\n"}
                  <span className="text-slate-400">
                    {"</"}div{">"}
                  </span>
                </code>
              </pre>
            </div>

            {/* Preview */}
            <div className="p-6 flex items-center justify-center bg-slate-900/50">
              <div className="w-full max-w-md">
                <div className="aspect-video w-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-8 text-white flex flex-col justify-center shadow-2xl">
                  <h1 className="text-3xl font-bold">Hello World</h1>
                  <p className="text-base mt-2 opacity-90">
                    Generated with TailRender API
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Output options */}
          <div className="border-t border-white/10 px-6 py-4 flex items-center justify-between bg-white/5">
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-400">Output:</span>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="bg-white/5 border-white/20 text-white hover:bg-white/10"
                >
                  PNG
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="bg-white/5 border-white/20 text-white hover:bg-white/10"
                >
                  JPEG
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="bg-white/5 border-white/20 text-white hover:bg-white/10"
                >
                  PDF
                </Button>
              </div>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="bg-white/5 border-white/20 text-white hover:bg-white/10"
            >
              Download
            </Button>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-8">
          <Link href="/editor">
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 hover:scale-105 transition-all"
            >
              Try the playground
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
