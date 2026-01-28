import { FileImage, FileText, Zap, Globe } from "lucide-react";

const features = [
  {
    icon: FileImage,
    title: "Image Generation",
    description:
      "Convert HTML and TailwindCSS to high-quality PNG or JPEG images. Perfect for social media cards, og:images, and dynamic graphics.",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: FileText,
    title: "PDF Generation",
    description:
      "Generate professional PDFs from HTML templates. Ideal for invoices, reports, certificates, and documents.",
    gradient: "from-blue-500 to-purple-500",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Optimized rendering engine delivers images and PDFs in milliseconds. Built for scale with global CDN distribution.",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    icon: Globe,
    title: "Template System",
    description:
      "Create reusable templates with variables. Update once, use everywhere. Version control for your designs.",
    gradient: "from-green-500 to-emerald-500",
  },
];

export function WhatWeDoSection() {
  return (
    <section className="py-24 px-4 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="w-[90%] max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-balance bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            What we do
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto text-balance leading-relaxed">
            Transform your HTML and TailwindCSS into production-ready images and
            PDFs with a simple API call
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-xl hover:shadow-2xl"
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">
                {feature.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Use cases */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
          <h3 className="text-2xl font-bold mb-6 text-white">
            Common use cases
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Social media cards",
              "Open Graph images",
              "Invoice generation",
              "Certificate creation",
              "Report generation",
              "Email templates",
              "Dynamic thumbnails",
              "Marketing materials",
              "Documentation PDFs",
            ].map((useCase, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 group"
              >
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:scale-125 transition-transform" />
                <span className="text-sm text-slate-300 group-hover:text-white transition-colors">
                  {useCase}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
