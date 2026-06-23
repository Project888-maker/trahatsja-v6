"use client"

interface HeroProps {
  onShopWomen: () => void
  onShopMen: () => void
}

export function Hero({ onShopWomen, onShopMen }: HeroProps) {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Video background */}
      <video
        src="https://v3b.fal.media/files/b/0a9f824d/QAnsN4XnYaGJ37rvGum-1_output.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80" />

      {/* Thin gold horizontal lines */}
      <div className="absolute top-1/3 left-0 right-0 h-px bg-[#c9a84c]/10" />
      <div className="absolute bottom-1/3 left-0 right-0 h-px bg-[#c9a84c]/10" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 flex flex-col items-center">
        {/* Eyebrow */}
        <p className="text-[#c9a84c] text-xs tracking-[0.5em] uppercase mb-8 font-sans">
          Est. 2024 &nbsp;·&nbsp; London
        </p>

        {/* Main heading */}
        <h1 className="font-serif text-[clamp(3.5rem,12vw,11rem)] leading-none tracking-[0.12em] text-[#f5f0e8] uppercase mb-4 text-balance">
          TRAHATSJA
        </h1>

        {/* Gold divider */}
        <div className="flex items-center gap-4 mb-6">
          <div className="h-px w-16 bg-[#c9a84c]" />
          <div className="w-1 h-1 bg-[#c9a84c] rotate-45" />
          <div className="h-px w-16 bg-[#c9a84c]" />
        </div>

        {/* Tagline */}
        <p className="font-serif italic text-[clamp(1rem,3vw,1.5rem)] text-[#f5f0e8]/75 tracking-[0.15em] mb-12">
          Wear Your Confidence
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={onShopWomen}
            className="group relative w-52 py-4 border border-[#c9a84c] text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-sans overflow-hidden transition-all duration-300 hover:text-black"
            aria-label="Shop Women's Collection"
          >
            <span className="absolute inset-0 bg-[#c9a84c] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            <span className="relative">Shop Women</span>
          </button>
          <button
            onClick={onShopMen}
            className="group relative w-52 py-4 border border-[#f5f0e8]/40 text-[#f5f0e8]/80 text-xs tracking-[0.3em] uppercase font-sans overflow-hidden transition-all duration-300 hover:text-black hover:border-[#f5f0e8]"
            aria-label="Shop Men's Collection"
          >
            <span className="absolute inset-0 bg-[#f5f0e8] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            <span className="relative">Shop Men</span>
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#f5f0e8]/40">
        <span className="text-[10px] tracking-[0.4em] uppercase font-sans">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#c9a84c]/60 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
