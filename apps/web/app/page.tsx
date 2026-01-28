import { Footer } from "@/components/footer";
import { AIAssistanceSection } from "@/components/landingpage/ai-assistant-section";
import { HeroSection } from "@/components/landingpage/hero-section";
import { PlaygroundSection } from "@/components/landingpage/playground-section";
import { WhatWeDoSection } from "@/components/landingpage/what-we-do-section";
import Navbar from "@/components/nav";

export default function Home() {
  return (
    <div className="font-sans min-h-screen w-full bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <Navbar />
      <main className="min-h-screen">
        <HeroSection />
        <WhatWeDoSection />
        <PlaygroundSection />
        <AIAssistanceSection />
      </main>
      <Footer />
    </div>
  );
}
