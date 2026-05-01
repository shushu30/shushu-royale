"use client"

import { ShoppingBag, Check } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useState } from "react"

const products = [
  {
    id: 1,
    name: "Midnight Oud",
    price: 285,
    description: "An intoxicating blend of rare oud and midnight jasmine",
    size: "100ml",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Golden Amber",
    price: 245,
    description: "Warm amber notes embraced by vanilla and sandalwood",
    size: "100ml",
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Royal Iris",
    price: 320,
    description: "Precious iris absolute with powdery violet undertones",
    size: "100ml",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Silk Musk",
    price: 195,
    description: "Delicate white musk with subtle floral whispers",
    size: "75ml",
    image: "https://images.unsplash.com/photo-1619994403073-2cec844b8e63?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Saffron Crown",
    price: 375,
    description: "Luxurious saffron threads woven with precious woods",
    size: "100ml",
    image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Pearl Essence",
    price: 265,
    description: "Luminous marine notes with a heart of white flowers",
    size: "100ml",
    image: "https://images.unsplash.com/photo-1608528577891-eb055944f2e7?q=80&w=800&auto=format&fit=crop",
  },
]

export function Shop() {
  const { addItem } = useCart()
  const [addedItems, setAddedItems] = useState<Set<number>>(new Set())

  const handleAddToCart = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      size: product.size,
      image: product.image,
    })
    
    // Show added feedback
    setAddedItems((prev) => new Set(prev).add(product.id))
    setTimeout(() => {
      setAddedItems((prev) => {
        const newSet = new Set(prev)
        newSet.delete(product.id)
        return newSet
      })
    }, 2000)
  }

  return (
    <section id="shop" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <span className="text-primary text-sm font-sans tracking-[0.4em] uppercase">
            Our Collection
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-light tracking-wider text-foreground">
            Luxury Fragrances
          </h2>
          <p className="mt-6 text-muted-foreground font-sans max-w-2xl mx-auto">
            Each fragrance is meticulously crafted using the finest ingredients sourced 
            from around the world, creating an olfactory experience like no other.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative bg-card border border-border/50 transition-all duration-500 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
            >
              {/* Image Container */}
              <div className="relative aspect-square overflow-hidden bg-secondary/20">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Quick Add Button */}
                <div className="absolute inset-0 flex items-center justify-center bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <button 
                    onClick={() => handleAddToCart(product)}
                    className={`flex items-center gap-2 px-6 py-3 font-sans text-sm tracking-[0.15em] uppercase transition-all duration-300 ${
                      addedItems.has(product.id)
                        ? "bg-green-600 text-white"
                        : "bg-primary text-primary-foreground hover:bg-primary/90"
                    }`}
                  >
                    {addedItems.has(product.id) ? (
                      <>
                        <Check className="w-4 h-4" />
                        Added!
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-light tracking-wider text-foreground group-hover:text-primary transition-colors duration-300">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground font-sans tracking-wider uppercase">
                      {product.size}
                    </p>
                  </div>
                  <p className="text-xl font-light text-primary">
                    ${product.price}
                  </p>
                </div>
                <p className="mt-4 text-sm text-muted-foreground font-sans leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden">
                <div className="absolute top-0 right-0 w-0 h-0 border-t-[48px] border-t-primary/20 border-l-[48px] border-l-transparent group-hover:border-t-primary/40 transition-colors duration-500" />
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-16 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-3 px-10 py-4 border border-primary text-primary font-sans font-medium text-sm tracking-[0.2em] uppercase transition-all duration-500 hover:bg-primary hover:text-primary-foreground"
          >
            View All Products
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
