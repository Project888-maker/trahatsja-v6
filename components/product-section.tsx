"use client"

import { ProductCard } from "@/components/product-card"
import type { CartItem } from "@/types/cart"

interface Product {
  id: string
  name: string
  price: number
  category: "women" | "men"
  image: string
  tag?: string
}

interface ProductSectionProps {
  id: string
  label: string
  title: string
  subtitle: string
  products: Product[]
  onAddToCart: (item: CartItem) => void
  reverse?: boolean
}

export function ProductSection({
  id,
  label,
  title,
  subtitle,
  products,
  onAddToCart,
  reverse = false,
}: ProductSectionProps) {
  return (
    <section id={id} className="py-20 md:py-28 px-6 md:px-10 bg-black">
      <div className="max-w-screen-xl mx-auto">
        {/* Section header */}
        <div className={`flex flex-col ${reverse ? "md:items-end md:text-right" : "md:items-start"} mb-14`}>
          <div className={`flex items-center gap-4 mb-5 ${reverse ? "md:flex-row-reverse" : ""}`}>
            <div className="h-px w-10 bg-[#c9a84c]" />
            <span className="text-[#c9a84c] text-[10px] tracking-[0.5em] uppercase font-sans">{label}</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-[#f5f0e8] mb-4 text-balance">{title}</h2>
          <p className="font-sans text-[#8a8070] text-sm max-w-md leading-relaxed">{subtitle}</p>
        </div>

        {/* Products grid */}
        <div
          className={`grid gap-6 md:gap-8 ${
            products.length === 3
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1 sm:grid-cols-2 max-w-2xl"
          } ${reverse ? "ml-auto" : ""}`}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>

        {/* View all link */}
        <div className={`mt-12 flex ${reverse ? "justify-end" : "justify-start"}`}>
          <a
            href="#"
            className="inline-flex items-center gap-3 text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-sans hover:gap-5 transition-all duration-300 group"
          >
            View Full Collection
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="group-hover:translate-x-1 transition-transform duration-300"
            >
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
