import { Button } from "@/components/ui/button";
import { Sparkles, MessageSquare, Wand2, Code } from "lucide-react";
import Link from "next/link";

const aiFeatures = [
  {
    icon: Wand2,
    title: "AI Template Generator",
    description:
      "Describe what you want in plain English and let AI generate the HTML and TailwindCSS code for you.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Code,
    title: "Smart Code Suggestions",
    description:
      "Get intelligent code completions and improvements as you build your templates.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: MessageSquare,
    title: "Natural Language Editing",
    description:
      "Make changes to your templates by simply describing what you want to modify.",
    gradient: "from-green-500 to-emerald-500",
  },
];

export function AIAssistanceSection() {
  return (
    <section className="py-24 px-4 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="w-[90%] max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 mb-6">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-slate-300 font-medium">
              Powered by AI
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-balance bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            AI assistance built-in
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto text-balance leading-relaxed">
            Create templates faster with AI-powered code generation and smart
            suggestions
          </p>
        </div>

        {/* AI features grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {aiFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-xl group"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}
              >
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-white">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Demo card */}
        <div className="bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-8 md:p-12 shadow-2xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                From idea to template in seconds
              </h3>
              <p className="text-slate-400 mb-6 leading-relaxed">
                Simply describe what you want to create, and our AI will
                generate production-ready HTML and TailwindCSS code. No design
                skills required.
              </p>
              <div className="space-y-3 mb-6">
                {[
                  {
                    title: "Generate templates",
                    desc: "from natural language descriptions",
                  },
                  {
                    title: "Refine and iterate",
                    desc: "with conversational editing",
                  },
                  {
                    title: "Export and deploy",
                    desc: "instantly via API",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                    <p className="text-sm">
                      <span className="font-medium text-white">
                        {item.title}
                      </span>{" "}
                      <span className="text-slate-400">{item.desc}</span>
                    </p>
                  </div>
                ))}
              </div>
              <Link href="/editor">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 hover:scale-105 transition-all"
                >
                  Try AI assistant
                  <Sparkles className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>

            {/* Chat interface mockup */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
              <div className="border-b border-white/10 px-4 py-3 flex items-center gap-2 bg-white/5">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-medium text-white">
                  AI Assistant
                </span>
              </div>
              <div className="p-4 space-y-4 h-80 overflow-y-auto bg-slate-950/50">
                {/* User message */}
                <div className="flex justify-end">
                  <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-2xl px-4 py-2 max-w-[80%] shadow-lg">
                    <p className="text-sm">
                      Create a social media card for a blog post about Next.js
                    </p>
                  </div>
                </div>

                {/* AI response */}
                <div className="flex justify-start">
                  <div className="bg-white/10 rounded-2xl px-4 py-2 max-w-[80%]">
                    <p className="text-sm mb-2 text-slate-300">
                      I'll create a social media card for you. Here's the
                      template:
                    </p>
                    <div className="bg-slate-950/80 rounded-lg p-2 font-mono text-xs">
                      <code className="text-cyan-400">{"<div"}</code>
                      <code className="text-slate-400">
                        {' className="...">'}
                      </code>
                      {"\n"}
                      <code className="text-slate-400">{"  ..."}</code>
                      {"\n"}
                      <code className="text-cyan-400">{"</div>"}</code>
                    </div>
                  </div>
                </div>

                {/* User message */}
                <div className="flex justify-end">
                  <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-2xl px-4 py-2 max-w-[80%] shadow-lg">
                    <p className="text-sm">Make the background gradient blue</p>
                  </div>
                </div>

                {/* AI response */}
                <div className="flex justify-start">
                  <div className="bg-white/10 rounded-2xl px-4 py-2 max-w-[80%]">
                    <p className="text-sm text-slate-300">
                      ✓ Updated with blue gradient background
                    </p>
                  </div>
                </div>
              </div>
              <div className="border-t border-white/10 px-4 py-3 bg-white/5">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <MessageSquare className="w-4 h-4" />
                  <span>Type a message...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
