"use client"

import { useState, useCallback } from "react"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { ProductSection } from "@/components/product-section"
import { BrandStory } from "@/components/brand-story"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"
import { Cart } from "@/components/cart"
import type { CartItem } from "@/types/cart"

// Single product image used for all products as per brief
const PRODUCT_IMAGE = "https://v3b.fal.media/files/b/0a9f8233/aUnulqpbvFNi438slrM44_image.png"

const womenProducts = [
  {
    id: "w1",
    name: "Black Lace Set",
    price: 89,
    category: "women" as const,
    image: PRODUCT_IMAGE,
    tag: "Bestseller",
  },
  {
    id: "w2",
    name: "Satin Bodysuit",
    price: 75,
    category: "women" as const,
    image: PRODUCT_IMAGE,
    tag: "New",
  },
  {
    id: "w3",
    name: "Ivory Brief Set",
    price: 95,
    category: "women" as const,
    image: PRODUCT_IMAGE,
  },
]

const menProducts = [
  {
    id: "m1",
    name: "Black Boxer Briefs",
    price: 45,
    category: "men" as const,
    image: PRODUCT_IMAGE,
    tag: "Bestseller",
  },
  {
    id: "m2",
    name: "Ivory Trunks",
    price: 45,
    category: "men" as const,
    image: PRODUCT_IMAGE,
    tag: "New",
  },
]

export default function TrahatsjaPage() {
  const [cartOpen, setCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const handleAddToCart = useCallback((item: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        return prev.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)
      }
      return [...prev, item]
    })
    setCartOpen(true)
  }, [])

  const handleRemoveFromCart = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id))
  }, [])

  const handleUpdateQuantity = useCallback((id: string, qty: number) => {
    setCartItems((prev) => prev.map((i) => i.id === id ? { ...i, quantity: qty } : i))
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <main className="bg-black min-h-screen">
      {/* Fixed Navbar */}
      <Navbar
        cartItems={cartItems}
        onCartOpen={() => setCartOpen(true)}
      />

      {/* Slide-out Cart */}
      <Cart
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onRemove={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
      />

      {/* Full-screen Hero */}
      <Hero
        onShopWomen={() => scrollToSection("women")}
        onShopMen={() => scrollToSection("men")}
      />

      {/* Thin gold marquee divider */}
      <div className="bg-[#c9a84c]/10 border-y border-[#c9a84c]/20 py-3 overflow-hidden">
        <div className="flex whitespace-nowrap">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="text-[10px] tracking-[0.5em] uppercase text-[#c9a84c]/50 font-sans mx-8">
              TRAHATSJA &nbsp;·&nbsp; WEAR YOUR CONFIDENCE &nbsp;·&nbsp; EST. 2024
            </span>
          ))}
        </div>
      </div>

      {/* Women Section */}
      <ProductSection
        id="women"
        label="Collection — Women"
        title="For the Woman Who Chooses Herself"
        subtitle="Exquisite lace, liquid satin, and the softest touch. Each piece designed to make you feel extraordinary from within."
        products={womenProducts}
        onAddToCart={handleAddToCart}
      />

      {/* Divider */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-10">
        <div className="h-px bg-gradient-to-r from-transparent via-[#c9a84c]/30 to-transparent" />
      </div>

      {/* Men Section */}
      <ProductSection
        id="men"
        label="Collection — Men"
        title="Refined. Restrained. Relentless."
        subtitle="Precision-cut luxury basics for the man who understands that true style begins with what no one else can see."
        products={menProducts}
        onAddToCart={handleAddToCart}
        reverse
      />

      {/* Brand Story */}
      <BrandStory />

      {/* Newsletter */}
      <Newsletter />

      {/* Footer */}
      <Footer />
    </main>
  )
}
