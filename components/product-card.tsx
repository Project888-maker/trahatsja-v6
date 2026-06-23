"use client"

import type { CartItem } from "@/types/cart"

interface Product {
  id: string
  name: string
  price: number
  category: "women" | "men"
  image: string
  tag?: string
}

interface ProductCardProps {
  product: Product
  onAddToCart: (item: CartItem) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const handleAdd = () => {
    onAddToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      category: product.category,
      image: product.image,
    })
  }

  return (
    <div className="product-card group cursor-pointer">
      {/* Image container */}
      <div className="relative overflow-hidden bg-[#0d0d0d] aspect-[3/4] mb-4">
        {product.tag && (
          <span className="absolute top-4 left-4 z-10 text-[10px] tracking-[0.3em] uppercase text-[#c9a84c] border border-[#c9a84c]/40 px-3 py-1 bg-black/60 font-sans">
            {product.tag}
          </span>
        )}

        <img
          src={product.image}
          alt={product.name}
          className="product-image w-full h-full object-cover transition-transform duration-700"
        />

        {/* Hover overlay */}
        <div className="product-overlay absolute inset-0 bg-black/50 opacity-0 transition-opacity duration-300 flex items-end justify-center pb-8">
          <button
            onClick={handleAdd}
            className="w-4/5 py-3.5 bg-[#c9a84c] text-black text-xs tracking-[0.3em] uppercase font-sans hover:bg-[#e4c97a] transition-colors duration-200"
            aria-label={`Add ${product.name} to cart`}
          >
            Add to Bag
          </button>
        </div>
      </div>

      {/* Product info */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-serif text-[#f5f0e8] text-base leading-tight mb-1">{product.name}</h3>
          <p className="text-[#8a8070] text-xs tracking-[0.1em] font-sans">
            {product.category === "women" ? "WOMEN" : "MEN"} · INTIMATES
          </p>
        </div>
        <p className="font-serif text-[#c9a84c] text-base">£{product.price}</p>
      </div>

      {/* Mobile add to cart */}
      <button
        onClick={handleAdd}
        className="md:hidden mt-3 w-full py-3 border border-[#c9a84c]/50 text-[#c9a84c] text-xs tracking-[0.25em] uppercase font-sans hover:bg-[#c9a84c] hover:text-black transition-all duration-200"
        aria-label={`Add ${product.name} to cart`}
      >
        Add to Bag
      </button>
    </div>
  )
}
