"use client"

import { ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background with overlay */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=2000&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/70" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-10 w-px h-32 bg-gradient-to-b from-transparent via-primary/50 to-transparent hidden lg:block" />
      <div className="absolute top-1/3 right-10 w-px h-32 bg-gradient-to-b from-transparent via-primary/50 to-transparent hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="space-y-8 animate-fade-in">
          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-primary/60" />
            <span className="text-primary text-sm font-sans tracking-[0.4em] uppercase">
              Est. 2024
            </span>
            <div className="h-px w-16 bg-primary/60" />
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wider text-foreground">
            Welcome to
            <span className="block mt-2 text-primary font-medium italic">
              Shushu Royale
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-2xl md:text-3xl font-light tracking-[0.2em] text-foreground/80 uppercase">
            The Essence of Luxury
          </p>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground font-sans font-light leading-relaxed max-w-2xl mx-auto">
            Discover fragrances crafted for those who embody elegance, exude confidence, 
            and embrace their inner royalty. Each scent tells a story of sophistication.
          </p>

          {/* CTA Button */}
          <div className="pt-6">
            <a
              href="#shop"
              className="group inline-flex items-center gap-3 px-10 py-4 bg-primary text-primary-foreground font-sans font-medium text-sm tracking-[0.2em] uppercase transition-all duration-500 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
            >
              Shop Now
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs font-sans tracking-[0.3em] text-muted-foreground uppercase">
          Scroll
        </span>
        <ChevronDown className="w-5 h-5 text-primary" />
      </div>
    </section>
  )
}
