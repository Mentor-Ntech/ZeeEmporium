"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Heart, Globe, Leaf } from "lucide-react"

export default function AboutPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-background">
        {/* Hero */}
        <div className="bg-secondary text-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">About Zee Emporium</h1>
            <p className="text-xl text-white/80 max-w-2xl">
              Celebrating modest fashion, timeless style, and cultural heritage through premium Islamic and unisex wear.
            </p>
          </div>
        </div>

        {/* Our Story */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center mb-20">
            <div>
              <h2 className="text-h2 mb-6">Our Story</h2>
              <p className="text-body-lg text-muted-foreground mb-4">
                Zee Emporium was founded with a vision to revolutionize modest fashion. We believe that style shouldn't
                compromise on values, comfort, or cultural identity.
              </p>
              <p className="text-body-lg text-muted-foreground">
                Our collections celebrate the beauty of Islamic wear while embracing unisex, gender-neutral designs that
                work for everyone.
              </p>
            </div>
            <img src="/placeholder.svg?key=kzxzj" alt="Our Story" className="rounded-2xl shadow-deep" />
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: "Authenticity", desc: "Genuine designs inspired by culture and tradition" },
              { icon: Globe, title: "Inclusivity", desc: "Fashion for everyone, regardless of identity" },
              { icon: Leaf, title: "Sustainability", desc: "Eco-friendly materials and ethical production" },
            ].map((value, idx) => (
              <div key={idx} className="card-base text-center">
                <value.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-h3 mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
