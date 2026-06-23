export function Footer() {
  const year = new Date().getFullYear()

  const links = {
    Shop: ["Women", "Men", "New Arrivals", "Bestsellers", "Sale"],
    Information: ["Our Story", "Sustainability", "Size Guide", "Care Instructions"],
    Support: ["Contact Us", "Shipping & Returns", "Privacy Policy", "Terms & Conditions"],
  }

  return (
    <footer className="bg-black border-t border-[#2a2520] pt-16 pb-8 px-6 md:px-10">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div>
            <h3 className="font-serif text-2xl tracking-[0.25em] text-[#f5f0e8] mb-4 uppercase">TRAHATSJA</h3>
            <div className="h-px w-8 bg-[#c9a84c] mb-5" />
            <p className="text-[#8a8070] text-sm leading-relaxed font-sans mb-6">
              Luxury intimates crafted for those who wear their confidence as their finest accessory.
            </p>
            {/* Social icons */}
            <div className="flex gap-4">
              {["Instagram", "Pinterest", "TikTok"].map((social) => (
                <a
                  key={social}
                  href="#"
                  aria-label={social}
                  className="text-[#8a8070] hover:text-[#c9a84c] transition-colors duration-200 text-xs tracking-[0.15em] uppercase font-sans"
                >
                  {social === "Instagram" && (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="2" y="2" width="20" height="20" rx="5"/>
                      <circle cx="12" cy="12" r="5"/>
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                    </svg>
                  )}
                  {social === "Pinterest" && (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.236 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.428 1.808-2.428.853 0 1.267.641 1.267 1.408 0 .858-.545 2.14-.828 3.33-.236.995.499 1.806 1.476 1.806 1.771 0 3.132-1.867 3.132-4.563 0-2.387-1.715-4.054-4.163-4.054-2.836 0-4.5 2.127-4.5 4.326 0 .856.33 1.774.741 2.276a.3.3 0 0 1 .069.286c-.076.313-.243.995-.276 1.134-.044.183-.145.222-.333.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.967-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.445 2.962.445 5.522 0 10-4.477 10-10S17.522 2 12 2z"/>
                    </svg>
                  )}
                  {social === "TikTok" && (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-[10px] tracking-[0.4em] uppercase text-[#c9a84c] font-sans mb-5">{category}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-[#8a8070] text-sm hover:text-[#f5f0e8] transition-colors duration-200 font-sans"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#2a2520] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#8a8070]/50 text-xs tracking-[0.15em] font-sans">
            © {year} TRAHATSJA. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Visa", "Mastercard", "Amex", "PayPal"].map((brand) => (
              <span key={brand} className="text-[#8a8070]/40 text-[10px] tracking-[0.15em] uppercase font-sans">
                {brand}
              </span>
            ))}
          </div>
          <p className="text-[#8a8070]/30 text-[10px] tracking-[0.2em] uppercase font-sans">
            London, United Kingdom
          </p>
        </div>
      </div>
    </footer>
  )
}
