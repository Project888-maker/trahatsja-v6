"use client"

import { useState } from "react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setSubmitted(true)
      setEmail("")
    }
  }

  return (
    <section className="relative py-24 md:py-32 px-6 md:px-10 bg-[#080808] overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, #c9a84c 0px, #c9a84c 1px, transparent 1px, transparent 80px),
                            repeating-linear-gradient(90deg, #c9a84c 0px, #c9a84c 1px, transparent 1px, transparent 80px)`
        }}
      />

      <div className="relative max-w-xl mx-auto text-center">
        {/* Icon */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-px w-12 bg-[#c9a84c]/50" />
          <div className="w-1.5 h-1.5 bg-[#c9a84c] rotate-45" />
          <div className="h-px w-12 bg-[#c9a84c]/50" />
        </div>

        <h2 className="font-serif text-3xl md:text-4xl text-[#f5f0e8] mb-4 text-balance">
          Join the Inner Circle
        </h2>
        <p className="font-sans text-[#8a8070] text-sm leading-relaxed mb-10">
          Receive first access to new collections, private sales, and stories from behind the atelier. Exclusively for those who appreciate the extraordinary.
        </p>

        {submitted ? (
          <div className="py-6 border border-[#c9a84c]/30 bg-[#c9a84c]/5">
            <p className="font-serif text-[#c9a84c] text-lg mb-1">Welcome to the Circle</p>
            <p className="text-[#8a8070] text-xs tracking-[0.2em] uppercase font-sans">You will be the first to know</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 bg-[#111] border border-[#2a2520] border-r-0 px-5 py-4 text-[#f5f0e8] text-sm font-sans placeholder:text-[#8a8070]/50 focus:outline-none focus:border-[#c9a84c]/50 transition-colors sm:border-r-0"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-[#c9a84c] text-black text-xs tracking-[0.3em] uppercase font-sans hover:bg-[#e4c97a] transition-colors duration-200 whitespace-nowrap border border-[#c9a84c]"
            >
              Subscribe
            </button>
          </form>
        )}

        <p className="text-[#8a8070]/50 text-[11px] tracking-[0.1em] mt-4 font-sans">
          No spam. Unsubscribe anytime. Your privacy is sacred.
        </p>
      </div>
    </section>
  )
}
