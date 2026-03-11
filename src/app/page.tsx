import Navbar from "@/components/Navbar";
import ScrollyTellingCanvas from "@/components/ScrollyTellingCanvas";
import OverlaySection from "@/components/OverlaySection";

export default function Home() {
  return (
    <main className="relative h-[600vh] w-full bg-[#050505]">
      {/* 1. Global Navigation */}
      <Navbar />

      {/* 2. Key Interactive Canvas (Fixed) */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <ScrollyTellingCanvas />
      </div>

      {/* 3. Narrative Sections (Overlay, scroll-linked) */}

      {/* SECTION 1: HERO (0 - 15%) */}
      <OverlaySection start={0} end={0.15} align="center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-4 drop-shadow-[0_0_50px_rgba(255,255,255,0.1)]">
          Sony WH-1000XM6
        </h1>
        <p className="text-xl md:text-3xl font-light text-white/80 mb-2 tracking-wide">
          Silence, perfected.
        </p>
        <p className="text-sm md:text-base text-white/50 max-w-lg mx-auto font-light">
          Flagship wireless noise cancelling, re‑engineered for a world that never stops.
        </p>
      </OverlaySection>

      {/* SECTION 2: ENGINEERING REVEAL (15 - 40%) */}
      <OverlaySection start={0.15} end={0.4} align="left" className="pl-4 md:pl-16 lg:pl-24">
        <div className="max-w-md">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight drop-shadow-md">
            Precision-engineered <br /> for silence.
          </h2>
          <div className="space-y-6 text-lg text-white/80 font-light drop-shadow-sm">
            <p>
              Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.
            </p>
            <p>
              Every component is tuned for balance, power, and comfort—hour after hour.
            </p>
          </div>
        </div>
      </OverlaySection>

      {/* SECTION 3: NOISE CANCELLING (40 - 65%) */}
      <OverlaySection start={0.4} end={0.65} align="right" className="pr-4 md:pr-16 lg:pr-24">
        <div className="text-right ml-auto max-w-md">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 drop-shadow-lg leading-tight">
            Adaptive noise cancelling, <br /> redefined.
          </h2>
          <ul className="space-y-6 text-lg text-white/80 inline-block text-right w-full drop-shadow-sm">
            <li className="flex items-center justify-end gap-4 group">
              <span className="group-hover:text-white transition-colors">Multi-microphone array listens in every direction.</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#00D6FF] shadow-[0_0_10px_#00D6FF]" />
            </li>
            <li className="flex items-center justify-end gap-4 group">
              <span className="group-hover:text-white transition-colors">Real-time noise analysis adjusts to your environment.</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#00D6FF] shadow-[0_0_10px_#00D6FF]" />
            </li>
            <li className="flex items-center justify-end gap-4 group">
              <span className="group-hover:text-white transition-colors">Your music stays pure—planes, trains, and crowds fade away.</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#00D6FF] shadow-[0_0_10px_#00D6FF]" />
            </li>
          </ul>
        </div>
      </OverlaySection>

      {/* SECTION 4: SOUND & UPSCALING (65 - 85%) */}
      <OverlaySection start={0.65} end={0.85} align="left" className="pl-4 md:pl-16 lg:pl-24">
        <div className="max-w-md">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-[#0050FF]/30 bg-[#0050FF]/10 text-[#0050FF] text-xs font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(0,80,255,0.2)]">
            Hi-Res Audio
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight drop-shadow-md">
            Immersive, <br /> lifelike sound.
          </h2>
          <div className="space-y-6 text-lg text-white/80 font-light drop-shadow-sm">
            <p>
              High-performance drivers unlock detail, depth, and texture in every track.
            </p>
            <p>
              AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive.
            </p>
          </div>
        </div>
      </OverlaySection>

      {/* SECTION 5: REASSEMBLY & CTA (85 - 100%) */}
      <OverlaySection start={0.85} end={1.0} align="center">
        <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Hear everything. <br /> Feel nothing else.
        </h2>
        <p className="text-xl md:text-2xl text-white/60 mb-12 font-light">
          WH-1000XM6. Designed for focus, crafted for comfort.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
          <button className="group relative px-12 py-4 rounded-full overflow-hidden bg-white text-black font-bold text-lg hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300 transform hover:scale-105">
            <span className="relative z-10">Experience WH-1000XM6</span>
          </button>
          <a href="#" className="text-white/50 hover:text-white transition-colors text-sm uppercase tracking-widest border-b border-transparent hover:border-white pb-1">
            See full specs
          </a>
        </div>
      </OverlaySection>

      {/* Scroll indicator for start */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-20 animate-pulse pointer-events-none opacity-30">
        <span className="block w-[1px] h-16 bg-gradient-to-b from-white to-transparent mx-auto"></span>
      </div>

    </main>
  );
}
