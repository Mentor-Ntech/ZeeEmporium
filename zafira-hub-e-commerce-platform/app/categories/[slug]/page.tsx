"use client"

import { use } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ProductCard } from "@/components/product/product-card"

interface PageProps {
  params: Promise<{ slug: string }>
}

export default function CategoryPage({ params }: PageProps) {
  const { slug } = use(params)
  
  const categories: Record<string, any> = {
    "islamic-wear": {
      title: "Islamic Wear",
      description: "Elegant and modest Islamic fashion collection",
      image: "/islamic-wear-collection.jpg",
      products: [
        {
          id: "1",
          title: "Premium Abaya with Gold Embroidery",
          image: "/elegant-abaya-dress.jpg",
          price: 129,
          originalPrice: 179,
          category: "Islamic Wear",
        },
        {
          id: "4",
          title: "Hijab Collection - Emerald Green",
          image: "/elegant-hijab-emerald.jpg",
          price: 45,
          category: "Islamic Wear",
        },
        {
          id: "7",
          title: "Elegant Long Sleeve Abaya",
          image: "/elegant-abaya-dress.jpg",
          price: 115,
          category: "Islamic Wear",
        },
      ],
    },
    unisex: {
      title: "Unisex Collection",
      description: "Modern minimalist designs for everyone",
      image: "/unisex-fashion-collection.jpg",
      products: [
        {
          id: "2",
          title: "Unisex Modest Linen Shirt",
          image: "/unisex-linen-shirt.jpg",
          price: 89,
          category: "Unisex",
        },
        {
          id: "5",
          title: "Unisex Oversized Sweater",
          image: "/oversized-sweater.png",
          price: 75,
          category: "Unisex",
        },
        {
          id: "8",
          title: "Unisex Neutral Blazer",
          image: "/unisex-linen-shirt.jpg",
          price: 125,
          category: "Unisex",
        },
      ],
    },
    footwear: {
      title: "Footwear",
      description: "Comfortable and stylish shoes for every occasion",
      image: "/footwear-collection.jpg",
      products: [
        {
          id: "3",
          title: "Comfortable Leather Loafers",
          image: "/comfortable-leather-loafers.jpg",
          price: 145,
          originalPrice: 195,
          category: "Footwear",
        },
        {
          id: "6",
          title: "Women Casual Sneakers",
          image: "/women-casual-sneakers.jpg",
          price: 99,
          originalPrice: 129,
          category: "Footwear",
        },
        {
          id: "9",
          title: "Premium Leather Boots",
          image: "/comfortable-leather-loafers.jpg",
          price: 165,
          originalPrice: 220,
          category: "Footwear",
        },
      ],
    },
  }

  const category = categories[slug] || categories["islamic-wear"]

  return (
    <>
      <Header />

      <main className="min-h-screen bg-background">
        {/* Hero */}
        <div className="relative bg-secondary text-white overflow-hidden py-20 md:py-32">
          <div className="absolute inset-0 opacity-20">
            <img src={category.image || "/placeholder.svg"} alt="" className="w-full h-full object-cover" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 md:px-8">
            <h1 className="text-h1 text-white mb-4">{category.title}</h1>
            <p className="text-xl text-white/80">{category.description}</p>
          </div>
        </div>

        {/* Products */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
          <div className="mb-12">
            <p className="text-muted-foreground">Showing {category.products.length} products</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {category.products.map((product: any) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
