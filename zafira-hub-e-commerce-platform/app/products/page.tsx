"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ProductCard } from "@/components/product/product-card"

export default function ProductsPage() {
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [priceRange, setPriceRange] = useState([0, 200])
  const [sortBy, setSortBy] = useState("newest")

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
    {
      id: "7",
      title: "Elegant Long Sleeve Abaya",
      image: "/elegant-abaya-dress.jpg",
      price: 115,
      category: "Islamic Wear",
    },
    { id: "8", title: "Unisex Neutral Blazer", image: "/unisex-linen-shirt.jpg", price: 125, category: "Unisex" },
    {
      id: "9",
      title: "Premium Leather Boots",
      image: "/comfortable-leather-loafers.jpg",
      price: 165,
      originalPrice: 220,
      category: "Footwear",
    },
  ]

  const filteredProducts = allProducts
    .filter((p) => selectedCategory === "all" || p.category === selectedCategory)
    .filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price
      if (sortBy === "price-high") return b.price - a.price
      return 0
    })

  return (
    <>
      <Header />

      <main className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-secondary text-white py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">All Products</h1>
            <p className="text-white/80">Browse our complete collection of Islamic and unisex fashion</p>
          </div>
        </div>

        {/* Products Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters - Mobile Toggle */}
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="lg:hidden btn-outline w-full flex items-center justify-center gap-2 mb-4"
            >
              ⚙️ Filters
            </button>

            {/* Filters */}
            <aside className={`lg:w-64 ${isFilterOpen ? "block" : "hidden lg:block"}`}>
              <div className="card-base sticky top-24">
                {/* Category Filter */}
                <div className="mb-8">
                  <h3 className="font-serif font-bold text-secondary mb-4">Category</h3>
                  <div className="space-y-3">
                    {["all", "Islamic Wear", "Unisex", "Footwear"].map((cat) => (
                      <label key={cat} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="category"
                          checked={selectedCategory === cat}
                          onChange={() => setSelectedCategory(cat)}
                          className="w-4 h-4 accent-primary"
                        />
                        <span className="text-foreground hover:text-primary transition-colors capitalize">
                          {cat === "all" ? "All Products" : cat}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div className="mb-8">
                  <h3 className="font-serif font-bold text-secondary mb-4">Price Range</h3>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min="0"
                      max="300"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number.parseInt(e.target.value)])}
                      className="w-full accent-primary"
                    />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">${priceRange[0]}</span>
                      <span className="font-semibold text-accent">${priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Sort */}
                <div>
                  <h3 className="font-serif font-bold text-secondary mb-4">Sort By</h3>
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="input-base w-full">
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-8">
                <p className="text-muted-foreground">Showing {filteredProducts.length} products</p>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} {...product} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20">
                  <div className="w-24 h-24 bg-cool-grey rounded-full flex items-center justify-center mb-6 text-4xl">
                    🔍
                  </div>
                  <h3 className="text-xl font-serif font-bold text-secondary mb-2">No Products Found</h3>
                  <p className="text-muted-foreground">Try adjusting your filters to find what you're looking for</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
