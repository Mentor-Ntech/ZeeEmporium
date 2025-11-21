"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ProductCard } from "@/components/product/product-card"
import Link from "next/link"
import { useState, useEffect, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"

function SearchContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [query, setQuery] = useState(searchParams.get("q") || "")

  const allProducts = [
    {
      id: "1",
      title: "Premium Abaya with Gold Embroidery",
      image: "/elegant-abaya-dress.jpg",
      price: 129,
      originalPrice: 179,
      category: "Islamic Wear",
    },
    { id: "2", title: "Unisex Modest Linen Shirt", image: "/unisex-linen-shirt.jpg", price: 89, category: "Unisex" },
    {
      id: "3",
      title: "Comfortable Leather Loafers",
      image: "/comfortable-leather-loafers.jpg",
      price: 145,
      originalPrice: 195,
      category: "Footwear",
    },
    {
      id: "4",
      title: "Hijab Collection - Emerald Green",
      image: "/elegant-hijab-emerald.jpg",
      price: 45,
      category: "Islamic Wear",
    },
    { id: "5", title: "Unisex Oversized Sweater", image: "/oversized-sweater.png", price: 75, category: "Unisex" },
    {
      id: "6",
      title: "Women Casual Sneakers",
      image: "/women-casual-sneakers.jpg",
      price: 99,
      originalPrice: 129,
      category: "Footwear",
    },
  ]

  const results = query.trim() ? allProducts.filter((p) => p.title.toLowerCase().includes(query.toLowerCase())) : []

  useEffect(() => {
    if (query) {
      const params = new URLSearchParams(searchParams.toString())
      params.set("q", query)
      router.replace(`/search?${params.toString()}`, { scroll: false })
    }
  }, [query, router, searchParams])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      const params = new URLSearchParams()
      params.set("q", query.trim())
      router.push(`/search?${params.toString()}`)
    }
  }

  return (
    <>
      <Header />

      <main className="min-h-screen bg-background">
        {/* Search Header */}
        <div className="bg-secondary text-white py-8 md:py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-6">Search Products</h1>

            <form className="flex gap-3" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search for abayas, shoes, hijabs..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg text-foreground focus:outline-none"
              />
              <button type="submit" className="btn-primary">
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Results */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          {query.trim() ? (
            <>
              <p className="text-muted-foreground mb-8">
                {results.length} result{results.length !== 1 ? "s" : ""} found for "{query}"
              </p>

              {results.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {results.map((product) => (
                    <ProductCard key={product.id} {...product} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20">
                  <div className="text-5xl mb-4">🔍</div>
                  <h2 className="text-2xl font-serif font-bold text-secondary mb-2">No Results Found</h2>
                  <p className="text-muted-foreground mb-8">Try searching with different keywords</p>
                  <Link href="/products" className="btn-primary">
                    View All Products
                  </Link>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="text-5xl mb-4">🔍</div>
              <h2 className="text-2xl font-serif font-bold text-secondary mb-2">Start Searching</h2>
              <p className="text-muted-foreground">Enter keywords to find products</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <>
        <Header />
        <main className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <div className="text-5xl mb-4">⏳</div>
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </main>
        <Footer />
      </>
    }>
      <SearchContent />
    </Suspense>
  )
}
