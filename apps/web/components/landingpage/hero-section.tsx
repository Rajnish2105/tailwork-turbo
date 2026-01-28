import { Button } from "@/components/ui/button";
import { ArrowRight, Code2, Sparkles } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      {/* Animated gradient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="w-[90%] max-w-7xl mx-auto text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 mb-8 hover:bg-white/10 transition-all duration-300">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-sm text-slate-300 font-medium">
            Powered by AI & TailwindCSS
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance leading-tight">
          Image & PDF generation API for{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-500 bg-clip-text text-transparent">
            HTML & TailwindCSS
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-3xl mx-auto text-balance leading-relaxed">
          Use REST API Token to easily create images and PDFs using{" "}
          <span className="text-cyan-400 font-semibold">tailwindcss</span> or{" "}
          <span className="text-blue-400 font-semibold">HTML</span>. Create
          templates for easy reuse. Perfect for social cards, invoices, and
          more.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link href="/editor">
            <Button
              size="lg"
              className="text-base px-8 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 hover:scale-105 transition-all group"
            >
              Get started
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Button
            size="lg"
            variant="outline"
            className="text-base px-8 bg-white/5 backdrop-blur-xl border-white/20 hover:bg-white/10 hover:border-white/40 text-white"
          >
            View documentation
          </Button>
        </div>

        {/* Code example */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-left shadow-2xl hover:bg-white/10 transition-all duration-300">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-3 text-sm text-slate-400 font-mono">
                terminal
              </span>
            </div>
            <pre className="text-sm font-mono overflow-x-auto">
              <code className="text-slate-300">
                <span className="text-cyan-400">curl</span>{" "}
                <span className="text-white">
                  https://api.tailrender.com/render
                </span>
                {"\n"}
                <span className="text-slate-400"> -H </span>
                <span className="text-green-400">
                  "Authorization: Bearer YOUR_API_KEY"
                </span>
                {"\n"}
                <span className="text-slate-400"> -H </span>
                <span className="text-green-400">
                  "Content-Type: application/json"
                </span>
                {"\n"}
                <span className="text-slate-400"> -d </span>
                <span className="text-yellow-400">
                  '{'{"html": "<div>...</div>"}'}'
                </span>
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
