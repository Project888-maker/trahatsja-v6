"use client"

import { useEffect } from "react"
import type { CartItem } from "@/types/cart"

interface CartProps {
  isOpen: boolean
  items: CartItem[]
  onClose: () => void
  onRemove: (id: string) => void
  onUpdateQuantity: (id: string, qty: number) => void
}

export function Cart({ isOpen, items, onClose, onRemove, onUpdateQuantity }: CartProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  // Lock body scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-label="Shopping bag"
        aria-modal="true"
        className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[#080808] border-l border-[#2a2520] flex flex-col cart-open"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-[#2a2520]">
          <div>
            <h2 className="font-serif text-xl tracking-[0.1em] text-[#f5f0e8]">Your Bag</h2>
            <p className="text-[#8a8070] text-xs tracking-[0.2em] uppercase font-sans mt-0.5">
              {items.length} {items.length === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-[#8a8070] hover:text-[#c9a84c] transition-colors duration-200"
            aria-label="Close cart"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center pt-16">
              <div className="w-16 h-16 border border-[#2a2520] flex items-center justify-center mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8a8070" strokeWidth="1.5">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
              </div>
              <p className="font-serif text-[#f5f0e8]/60 text-lg mb-2">Your bag is empty</p>
              <p className="text-[#8a8070] text-xs tracking-[0.15em] uppercase font-sans">Add something exquisite</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 pb-6 border-b border-[#2a2520]/50 last:border-0">
                {/* Item image */}
                <div className="w-20 h-24 bg-[#0d0d0d] flex-shrink-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Item details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-serif text-[#f5f0e8] text-sm leading-tight pr-2">{item.name}</h3>
                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-[#8a8070] hover:text-[#c9a84c] transition-colors flex-shrink-0"
                      aria-label={`Remove ${item.name}`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M18 6 6 18M6 6l12 12"/>
                      </svg>
                    </button>
                  </div>
                  <p className="text-[#8a8070] text-xs tracking-[0.1em] uppercase font-sans mb-3">
                    {item.category}
                  </p>
                  <div className="flex items-center justify-between">
                    {/* Quantity */}
                    <div className="flex items-center border border-[#2a2520]">
                      <button
                        onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="w-8 h-8 flex items-center justify-center text-[#8a8070] hover:text-[#c9a84c] transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14"/>
                        </svg>
                      </button>
                      <span className="w-8 text-center text-[#f5f0e8] text-sm font-sans">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-[#8a8070] hover:text-[#c9a84c] transition-colors"
                        aria-label="Increase quantity"
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 5v14M5 12h14"/>
                        </svg>
                      </button>
                    </div>
                    <p className="font-serif text-[#c9a84c]">£{(item.price * item.quantity).toFixed(0)}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-8 py-6 border-t border-[#2a2520]">
            {/* Subtotal */}
            <div className="flex justify-between items-center mb-2">
              <span className="text-[#8a8070] text-xs tracking-[0.2em] uppercase font-sans">Subtotal</span>
              <span className="font-serif text-[#f5f0e8] text-lg">£{subtotal.toFixed(0)}</span>
            </div>
            <p className="text-[#8a8070] text-xs tracking-[0.1em] font-sans mb-6">
              Shipping & taxes calculated at checkout
            </p>

            {/* Checkout */}
            <button className="w-full py-4 bg-[#c9a84c] text-black text-xs tracking-[0.35em] uppercase font-sans hover:bg-[#e4c97a] transition-colors duration-200 mb-3">
              Proceed to Checkout
            </button>
            <button
              onClick={onClose}
              className="w-full py-3 border border-[#2a2520] text-[#8a8070] text-xs tracking-[0.25em] uppercase font-sans hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors duration-200"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
