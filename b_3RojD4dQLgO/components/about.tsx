"use client"

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=800&auto=format&fit=crop"
                alt="Shushu Royale Craftsmanship"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-primary/30 -z-10" />
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-primary/20 -z-10" />
            
            {/* Floating badge */}
            <div className="absolute -bottom-8 -right-8 lg:-right-12 bg-primary text-primary-foreground p-6 lg:p-8 text-center">
              <p className="text-4xl lg:text-5xl font-light">10+</p>
              <p className="text-xs font-sans tracking-[0.2em] uppercase mt-1">Years of Excellence</p>
            </div>
          </div>

          {/* Content Side */}
          <div className="lg:pl-8">
            <span className="text-primary text-sm font-sans tracking-[0.4em] uppercase">
              Our Story
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-light tracking-wider text-foreground leading-tight">
              Crafting <span className="text-primary italic">Excellence</span> Since 2014
            </h2>
            
            <div className="mt-8 space-y-6 text-muted-foreground font-sans leading-relaxed">
              <p className="text-lg">
                Shushu Royale was born from a passion for luxury and timeless fragrance. 
                Our mission is to create scents that inspire confidence and leave a lasting impression.
              </p>
              <p>
                Each fragrance in our collection is a masterpiece, carefully composed by world-renowned 
                perfumers using the rarest and most precious ingredients. From the sun-drenched fields 
                of Grasse to the mystical forests of Oman, we source only the finest raw materials.
              </p>
              <p>
                Our commitment to excellence extends beyond the bottle. Every aspect of Shushu Royale—from 
                our handcrafted flacons to our personalized service—reflects our dedication to the art of 
                luxury perfumery.
              </p>
            </div>

            {/* Values */}
            <div className="mt-12 grid grid-cols-3 gap-8">
              {[
                { number: "50+", label: "Unique Scents" },
                { number: "100%", label: "Natural Oils" },
                { number: "15K+", label: "Happy Clients" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl lg:text-4xl font-light text-primary">{stat.number}</p>
                  <p className="mt-2 text-xs font-sans tracking-[0.15em] text-muted-foreground uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Signature */}
            <div className="mt-12 pt-8 border-t border-border">
              <p className="text-2xl italic text-foreground/80">Shushu Royale</p>
              <p className="text-sm font-sans text-muted-foreground tracking-wider mt-1">
                Master Perfumer & Founder
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
