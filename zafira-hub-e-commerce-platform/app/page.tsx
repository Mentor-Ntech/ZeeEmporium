"use client"

import type React from "react"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ProductCard } from "@/components/product/product-card"
import { HeroCarousel } from "@/components/layout/hero-carousel"
import Link from "next/link"
import { useState } from "react"

export default function HomePage() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const featuredProducts = [
    {
      id: "1",
      title: "Premium Abaya with Gold Embroidery",
      image: "/elegant-abaya-dress.jpg",
      price: 129,
      originalPrice: 179,
      category: "Islamic Wear",
      rating: 4.8,
      reviews: 156,
    },
    {
      id: "2",
      title: "Unisex Modest Linen Shirt",
      image: "/unisex-linen-shirt.jpg",
      price: 89,
      category: "Unisex",
      rating: 4.6,
      reviews: 92,
    },
    {
      id: "3",
      title: "Comfortable Leather Loafers",
      image: "/comfortable-leather-loafers.jpg",
      price: 145,
      originalPrice: 195,
      category: "Footwear",
      rating: 4.9,
      reviews: 234,
    },
    {
      id: "4",
      title: "Hijab Collection - Emerald Green",
      image: "/elegant-hijab-emerald.jpg",
      price: 45,
      category: "Islamic Wear",
      rating: 4.7,
      reviews: 128,
    },
    {
      id: "5",
      title: "Unisex Oversized Sweater",
      image: "/oversized-sweater.png",
      price: 75,
      category: "Unisex",
      rating: 4.5,
      reviews: 67,
    },
    {
      id: "6",
      title: "Women Casual Sneakers",
      image: "/women-casual-sneakers.jpg",
      price: 99,
      originalPrice: 129,
      category: "Footwear",
      rating: 4.8,
      reviews: 189,
    },
  ]

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    setSubscribed(true)
    setEmail("")
    setTimeout(() => setSubscribed(false), 3000)
  }

  return (
    <>
      <Header />

      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-secondary/80 to-secondary overflow-hidden">
          <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-32 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 z-10">
              <div className="inline-flex items-center gap-2 mb-6 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full animate-fade-in">
                <span className="text-lg">✨</span>
                <span className="text-accent font-medium text-sm">New Collection Available</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight text-balance animate-slide-up">
                Modest Fashion, Timeless Style
              </h1>

              <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed text-balance max-w-xl animate-slide-up-delay">
                Discover our curated collection of premium Islamic and unisex fashion designed for the modern lifestyle.
                Express yourself with confidence and grace.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 animate-slide-up-delay-2">
                <Link href="/products" className="btn-primary inline-flex items-center justify-center gap-2">
                  Shop Now →
                </Link>
                <Link
                  href="/categories/islamic-wear"
                  className="btn-secondary inline-flex items-center justify-center gap-2"
                >
                  Explore Collections
                </Link>
              </div>

              <div className="flex gap-8 mt-12 animate-fade-in-delay">
                <div>
                  <div className="text-3xl font-bold text-white">500+</div>
                  <div className="text-white/70 text-sm">Premium Products</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">50K+</div>
                  <div className="text-white/70 text-sm">Happy Customers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">4.8★</div>
                  <div className="text-white/70 text-sm">Average Rating</div>
                </div>
              </div>
            </div>

            <div className="flex-1 w-full md:w-auto hidden md:block z-10">
              <HeroCarousel />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-background py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
              {[
                { emoji: "🚚", title: "Free Shipping", desc: "On orders over $100 worldwide" },
                { emoji: "🔒", title: "Secure Payment", desc: "100% safe and encrypted checkout" },
                { emoji: "⭐", title: "Premium Quality", desc: "Finest materials and craftsmanship" },
                { emoji: "↩️", title: "Easy Returns", desc: "30-day returns, no questions asked" },
              ].map((feature, idx) => (
                <div key={idx} className="card-base text-center">
                  <div className="text-4xl mb-4">{feature.emoji}</div>
                  <h3 className="font-serif font-bold text-secondary mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="bg-background py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex items-end justify-between mb-16">
              <div>
                <h2 className="text-h2 mb-4">Featured Products</h2>
                <p className="text-body-lg text-muted-foreground">
                  Discover our best-selling collection handpicked for you
                </p>
              </div>
              <Link href="/products" className="text-accent hover:text-accent/80 font-semibold hidden md:block">
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>

            <div className="text-center">
              <Link href="/products" className="btn-primary inline-flex items-center gap-2">
                Explore All Products →
              </Link>
            </div>
          </div>
        </section>

        {/* Categories Preview */}
        <section className="bg-cool-grey py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="mb-16">
              <h2 className="text-h2 mb-4">Shop by Category</h2>
              <p className="text-body-lg text-muted-foreground">Find your perfect style</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Islamic Wear",
                  desc: "Elegant abayas, hijabs & modest pieces",
                  image: "/islamic-wear-collection.jpg",
                  slug: "islamic-wear",
                },
                {
                  title: "Unisex Collection",
                  desc: "Modern minimalist designs for everyone",
                  image: "/unisex-fashion-collection.jpg",
                  slug: "unisex",
                },
                {
                  title: "Footwear",
                  desc: "Comfortable and stylish shoes",
                  image: "/footwear-collection.jpg",
                  slug: "footwear",
                },
              ].map((category, idx) => (
                <Link key={idx} href={`/categories/${category.slug}`} className="group">
                  <div className="relative overflow-hidden rounded-xl h-80 mb-4">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                      <h3 className="text-2xl font-serif font-bold mb-2">{category.title}</h3>
                      <p className="text-sm opacity-90">{category.desc}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-background py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="mb-16 text-center">
              <h2 className="text-h2 mb-4">What Our Customers Say</h2>
              <p className="text-body-lg text-muted-foreground">Join thousands of satisfied customers worldwide</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Fatima Al-Mansouri",
                  role: "Fashion Enthusiast",
                  content: "Zee Emporium offers the best quality abayas I've found. The craftsmanship is impeccable!",
                  rating: 5,
                },
                {
                  name: "Ahmed Hassan",
                  role: "Business Owner",
                  content: "Finally found unisex fashion that matches my style. Highly recommend!",
                  rating: 5,
                },
                {
                  name: "Amara Johnson",
                  role: "Design Professional",
                  content: "Excellent service, fast delivery, and beautiful designs. Will definitely order again!",
                  rating: 4.8,
                },
              ].map((testimonial, idx) => (
                <div key={idx} className="card-base">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={
                          i < Math.floor(testimonial.rating) ? "text-accent text-lg" : "text-muted-foreground text-lg"
                        }
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-foreground mb-6 leading-relaxed italic">"{testimonial.content}"</p>
                  <div>
                    <div className="font-semibold text-secondary">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="bg-secondary py-16 md:py-24">
          <div className="max-w-2xl mx-auto px-4 md:px-8">
            <h2 className="text-h2 text-white mb-6 text-center">Stay Updated</h2>
            <p className="text-white/80 text-center mb-8 leading-relaxed">
              Subscribe to our newsletter for exclusive offers, new collections, and style inspiration delivered to your
              inbox.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 input-base"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>

            {subscribed && (
              <div className="mt-4 text-center text-accent font-medium">
                Thanks for subscribing! Check your email soon.
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
