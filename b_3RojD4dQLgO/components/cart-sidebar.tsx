"use client"

import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"
import { useCart } from "@/contexts/cart-context"

export function CartSidebar() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalItems, totalPrice } = useCart()

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-background/80 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
      />

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-background border-l border-border z-50 transform transition-transform duration-500 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-light tracking-wider text-foreground">
                Your Cart
              </h2>
              <span className="text-sm text-muted-foreground font-sans">
                ({totalItems} {totalItems === 1 ? "item" : "items"})
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mb-4" />
                <p className="text-lg font-light text-muted-foreground">
                  Your cart is empty
                </p>
                <p className="mt-2 text-sm text-muted-foreground/70 font-sans">
                  Add some luxurious fragrances to your collection
                </p>
                <button
                  onClick={closeCart}
                  className="mt-6 px-8 py-3 border border-primary text-primary font-sans text-sm tracking-[0.15em] uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 pb-6 border-b border-border/50 last:border-0"
                  >
                    {/* Product Image */}
                    <div className="w-24 h-24 flex-shrink-0 bg-secondary/20 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-base font-light tracking-wider text-foreground">
                            {item.name}
                          </h3>
                          <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider">
                            {item.size}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                          aria-label={`Remove ${item.name} from cart`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center border border-border">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary/30 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-10 text-center text-sm font-sans">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary/30 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Price */}
                        <p className="text-base font-light text-primary">
                          ${item.price * item.quantity}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-6 border-t border-border bg-card/50">
              {/* Subtotal */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground font-sans uppercase tracking-wider">
                  Subtotal
                </span>
                <span className="text-lg font-light text-foreground">
                  ${totalPrice}
                </span>
              </div>
              <p className="text-xs text-muted-foreground font-sans mb-6">
                Shipping and taxes calculated at checkout
              </p>

              {/* Checkout Button */}
              <button className="w-full py-4 bg-primary text-primary-foreground font-sans font-medium text-sm tracking-[0.2em] uppercase hover:bg-primary/90 transition-colors duration-300">
                Proceed to Checkout
              </button>

              {/* Continue Shopping */}
              <button
                onClick={closeCart}
                className="w-full mt-3 py-3 border border-border text-muted-foreground font-sans text-sm tracking-[0.15em] uppercase hover:text-foreground hover:border-foreground/50 transition-all duration-300"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
