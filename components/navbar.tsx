"use client"

import { useState, useEffect } from "react"
import type { CartItem } from "@/types/cart"

interface NavbarProps {
  cartItems: CartItem[]
  onCartOpen: () => void
}

export function Navbar({ cartItems, onCartOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = (sectionId: string) => {
    setMenuOpen(false)
    const el = document.getElementById(sectionId)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-black/95 backdrop-blur-sm border-b border-[#2a2520]" : "bg-transparent"
        }`}
      >
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
          {/* Left nav */}
          <nav className="hidden md:flex items-center gap-10">
            <button
              onClick={() => handleNavClick("women")}
              className="text-xs tracking-[0.25em] text-[#f5f0e8]/80 hover:text-[#c9a84c] transition-colors duration-300 font-sans uppercase"
            >
              Women
            </button>
            <button
              onClick={() => handleNavClick("men")}
              className="text-xs tracking-[0.25em] text-[#f5f0e8]/80 hover:text-[#c9a84c] transition-colors duration-300 font-sans uppercase"
            >
              Men
            </button>
            <button
              onClick={() => handleNavClick("story")}
              className="text-xs tracking-[0.25em] text-[#f5f0e8]/80 hover:text-[#c9a84c] transition-colors duration-300 font-sans uppercase"
            >
              Our Story
            </button>
          </nav>

          {/* Center logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="absolute left-1/2 -translate-x-1/2 font-serif text-xl md:text-2xl tracking-[0.3em] text-[#f5f0e8] hover:text-[#c9a84c] transition-colors duration-300 uppercase"
          >
            TRAHATSJA
          </button>

          {/* Right: cart + mobile menu */}
          <div className="flex items-center gap-6 ml-auto">
            {/* Cart button */}
            <button
              onClick={onCartOpen}
              className="relative flex items-center gap-2 text-[#f5f0e8]/80 hover:text-[#c9a84c] transition-colors duration-300"
              aria-label={`Open cart, ${totalItems} items`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              <span className="text-xs tracking-[0.2em] uppercase font-sans">Bag</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-[#c9a84c] text-black text-[10px] font-bold flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col gap-1.5 text-[#f5f0e8]"
              aria-label="Toggle menu"
            >
              <span className={`block w-6 h-px bg-current transition-transform duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-6 h-px bg-current transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-6 h-px bg-current transition-transform duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-black/98 border-t border-[#2a2520] py-8">
            <nav className="flex flex-col items-center gap-8">
              {["women", "men", "story"].map((id) => (
                <button
                  key={id}
                  onClick={() => handleNavClick(id)}
                  className="text-sm tracking-[0.3em] uppercase text-[#f5f0e8]/80 hover:text-[#c9a84c] transition-colors duration-300"
                >
                  {id === "story" ? "Our Story" : id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
