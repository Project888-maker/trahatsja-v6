export function BrandStory() {
  return (
    <section id="story" className="bg-[#050505] py-24 md:py-36 px-6 md:px-10">
      <div className="max-w-screen-xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-6 mb-16">
          <div className="h-px flex-1 bg-[#2a2520]" />
          <span className="text-[#c9a84c] text-[10px] tracking-[0.5em] uppercase font-sans">Our Story</span>
          <div className="h-px flex-1 bg-[#2a2520]" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Left: Image block */}
          <div className="relative">
            <div className="aspect-[4/5] bg-[#0d0d0d] overflow-hidden">
              <img
                src="https://v3b.fal.media/files/b/0a9f8233/aUnulqpbvFNi438slrM44_image.png"
                alt="TRAHATSJA brand story"
                className="w-full h-full object-cover opacity-90"
              />
            </div>
            {/* Gold frame accent */}
            <div className="absolute -bottom-4 -right-4 w-3/4 h-3/4 border border-[#c9a84c]/20 -z-0 pointer-events-none" />
          </div>

          {/* Right: Text */}
          <div className="relative z-10">
            <h2 className="font-serif text-4xl md:text-5xl text-[#f5f0e8] leading-tight mb-8 text-balance">
              Born From the Belief That Intimacy Is Power
            </h2>

            <div className="w-12 h-px bg-[#c9a84c] mb-8" />

            <p className="font-sans text-[#8a8070] leading-relaxed mb-6 text-base">
              TRAHATSJA was founded in London with a single conviction: that what you wear closest to your skin should be extraordinary. Each piece is a quiet declaration — crafted not for public approval, but for your own.
            </p>

            <p className="font-sans text-[#8a8070] leading-relaxed mb-10 text-base">
              We source the finest French lace, Italian satin, and ethically produced silks. Every seam, every clasp, every detail is deliberate. Because true luxury is felt before it is seen.
            </p>

            <div className="grid grid-cols-3 gap-6 border-t border-[#2a2520] pt-8">
              {[
                { number: "100%", label: "Ethically sourced" },
                { number: "14", label: "Signature fabrics" },
                { number: "∞", label: "Confidence delivered" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-serif text-2xl text-[#c9a84c] mb-1">{stat.number}</p>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#8a8070] font-sans">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pull quote */}
        <blockquote className="mt-24 text-center max-w-2xl mx-auto">
          <p className="font-serif italic text-2xl md:text-3xl text-[#f5f0e8]/70 leading-relaxed text-balance mb-6">
            &ldquo;Luxury is not about price. It is about precision, purpose, and the quiet power of knowing you are wearing the very best.&rdquo;
          </p>
          <cite className="text-[10px] tracking-[0.4em] uppercase text-[#c9a84c] font-sans not-italic">
            — The Founders
          </cite>
        </blockquote>
      </div>
    </section>
  )
}
