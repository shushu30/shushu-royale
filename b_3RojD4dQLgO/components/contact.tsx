"use client"

import { useState } from "react"
import { Send, MessageCircle, MapPin, Mail, Phone } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    // Reset form
    setFormData({ name: "", email: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <span className="text-primary text-sm font-sans tracking-[0.4em] uppercase">
            Get in Touch
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-light tracking-wider text-foreground">
            Contact Us
          </h2>
          <p className="mt-6 text-muted-foreground font-sans max-w-2xl mx-auto">
            We would love to hear from you. Reach out for inquiries, 
            collaborations, or to schedule a private consultation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Form */}
          <div className="order-2 lg:order-1">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label 
                  htmlFor="name" 
                  className="block text-sm font-sans tracking-[0.15em] text-muted-foreground uppercase mb-3"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-0 py-4 bg-transparent border-0 border-b border-border text-foreground font-sans placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors duration-300"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label 
                  htmlFor="email" 
                  className="block text-sm font-sans tracking-[0.15em] text-muted-foreground uppercase mb-3"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-0 py-4 bg-transparent border-0 border-b border-border text-foreground font-sans placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors duration-300"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label 
                  htmlFor="message" 
                  className="block text-sm font-sans tracking-[0.15em] text-muted-foreground uppercase mb-3"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-0 py-4 bg-transparent border-0 border-b border-border text-foreground font-sans placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors duration-300 resize-none"
                  placeholder="Tell us about your inquiry..."
                />
              </div>

              <button
                type="submit"
                className="group inline-flex items-center gap-3 px-10 py-4 bg-primary text-primary-foreground font-sans font-medium text-sm tracking-[0.2em] uppercase transition-all duration-500 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
              >
                Send Message
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="order-1 lg:order-2">
            <div className="space-y-12">
              {/* WhatsApp Button */}
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-6 p-6 bg-card border border-border hover:border-primary/50 transition-all duration-500 group"
              >
                <div className="w-14 h-14 flex items-center justify-center bg-primary/10 group-hover:bg-primary transition-colors duration-300">
                  <MessageCircle className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <div>
                  <p className="text-lg font-light tracking-wider text-foreground group-hover:text-primary transition-colors duration-300">
                    WhatsApp
                  </p>
                  <p className="text-sm font-sans text-muted-foreground mt-1">
                    Chat with us directly
                  </p>
                </div>
              </a>

              {/* Contact Details */}
              <div className="space-y-8 pt-8 border-t border-border">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 flex items-center justify-center bg-primary/10">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-sans tracking-[0.15em] text-muted-foreground uppercase">
                      Visit Us
                    </p>
                    <p className="mt-2 text-foreground font-light">
                      123 Luxury Avenue<br />
                      Paris, France 75008
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 flex items-center justify-center bg-primary/10">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-sans tracking-[0.15em] text-muted-foreground uppercase">
                      Email
                    </p>
                    <a 
                      href="mailto:contact@shushuroyale.com" 
                      className="mt-2 text-foreground font-light hover:text-primary transition-colors duration-300 block"
                    >
                      contact@shushuroyale.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 flex items-center justify-center bg-primary/10">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-sans tracking-[0.15em] text-muted-foreground uppercase">
                      Phone
                    </p>
                    <a 
                      href="tel:+33123456789" 
                      className="mt-2 text-foreground font-light hover:text-primary transition-colors duration-300 block"
                    >
                      +33 1 23 45 67 89
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="pt-8 border-t border-border">
                <p className="text-sm font-sans tracking-[0.15em] text-muted-foreground uppercase mb-4">
                  Boutique Hours
                </p>
                <div className="space-y-2 font-sans text-foreground/80">
                  <p>Monday - Friday: 10:00 AM - 8:00 PM</p>
                  <p>Saturday: 11:00 AM - 7:00 PM</p>
                  <p>Sunday: By Appointment Only</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
