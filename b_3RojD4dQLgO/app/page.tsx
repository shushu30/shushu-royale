"use client"

import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Featured } from "@/components/featured"
import { Shop } from "@/components/shop"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { CartSidebar } from "@/components/cart-sidebar"
import { CartProvider } from "@/contexts/cart-context"

export default function Home() {
  return (
    <CartProvider>
      <main className="min-h-screen">
        <Navigation />
        <Hero />
        <Featured />
        <Shop />
        <About />
        <Contact />
        <Footer />
        <CartSidebar />
      </main>
    </CartProvider>
  )
}
