"use client"

import { Star } from "lucide-react"

const featuredProducts = [
  {
    id: 1,
    name: "Noir Élégance",
    tagline: "Best Seller",
    description: "A captivating blend of dark amber and oriental spices",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Rose Dorée",
    tagline: "New Arrival",
    description: "Luxurious Bulgarian rose with golden oud undertones",
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Velvet Royale",
    tagline: "Signature",
    description: "The quintessential fragrance of sophistication",
    image: "https://images.unsplash.com/photo-1592914610354-fd354ea45e48?q=80&w=800&auto=format&fit=crop",
  },
]

export function Featured() {
  return (
    <section id="collection" className="py-24 lg:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <span className="text-primary text-sm font-sans tracking-[0.4em] uppercase">
            Featured Collection
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-light tracking-wider text-foreground">
            Best Sellers
          </h2>
          <div className="mt-6 flex items-center justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-primary text-primary" />
            ))}
          </div>
        </div>

        {/* Featured Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className="group relative"
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-card">
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Tag */}
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-4 py-1 bg-primary text-primary-foreground text-xs font-sans tracking-[0.2em] uppercase">
                    {product.tagline}
                  </span>
                </div>

                {/* Hover CTA */}
                <div className="absolute bottom-6 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <button className="px-8 py-3 bg-foreground text-background font-sans text-sm tracking-[0.2em] uppercase hover:bg-primary hover:text-primary-foreground transition-colors duration-300">
                    View Details
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="text-center">
                <h3 className="text-2xl font-light tracking-wider text-foreground group-hover:text-primary transition-colors duration-300">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground font-sans">
                  {product.description}
                </p>
              </div>

              {/* Decorative number */}
              <div className="absolute -top-4 -right-4 text-8xl font-light text-primary/10 select-none hidden lg:block">
                0{index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
