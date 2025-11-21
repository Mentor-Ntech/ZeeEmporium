"use client"

import { use, useState, useEffect } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import Link from "next/link"
import { useCart } from "@/hooks/use-cart"
import { useWishlist } from "@/hooks/use-wishlist"
import { toast } from "@/hooks/use-toast"

interface PageProps {
  params: Promise<{ id: string }>
}

// Products database - should match products from products page
const productsDatabase = [
  {
    id: "1",
    title: "Premium Abaya with Gold Embroidery",
    category: "Islamic Wear",
    price: 129,
    originalPrice: 179,
    rating: 4.8,
    reviews: 248,
    description:
      "Our premium abaya features exquisite gold embroidery and is crafted from the finest sustainable materials. Perfect for both casual and formal occasions.",
    details: [
      "Premium sustainable fabric",
      "Hand-stitched gold embroidery",
      "Breathable and comfortable",
      "Available in multiple colors",
      "Machine washable",
    ],
    images: [
      "/elegant-abaya-front.jpg",
      "/elegant-abaya-back.jpg",
      "/elegant-abaya-detail.jpg",
      "/elegant-abaya-worn.jpg",
    ],
    colors: ["Emerald", "Navy", "Black", "Gold"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: "2",
    title: "Unisex Modest Linen Shirt",
    category: "Unisex",
    price: 89,
    originalPrice: null,
    rating: 4.6,
    reviews: 92,
    description:
      "A versatile and comfortable linen shirt designed for everyone. Features a relaxed fit, breathable fabric, and timeless design that works for any occasion.",
    details: [
      "100% premium linen fabric",
      "Relaxed fit for comfort",
      "Machine washable",
      "Available in multiple sizes",
      "Gender-neutral design",
    ],
    images: ["/unisex-linen-shirt.jpg", "/unisex-linen-shirt.jpg", "/unisex-linen-shirt.jpg"],
    colors: ["Beige", "White", "Navy", "Olive"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: "3",
    title: "Comfortable Leather Loafers",
    category: "Footwear",
    price: 145,
    originalPrice: 195,
    rating: 4.9,
    reviews: 234,
    description:
      "Premium leather loafers that combine style and comfort. Perfect for both casual and semi-formal occasions with superior craftsmanship.",
    details: [
      "Genuine leather upper",
      "Cushioned insole",
      "Durable rubber sole",
      "Handcrafted quality",
      "Available in multiple colors",
    ],
    images: [
      "/comfortable-leather-loafers.jpg",
      "/comfortable-leather-loafers.jpg",
      "/comfortable-leather-loafers.jpg",
    ],
    colors: ["Brown", "Black", "Tan"],
    sizes: ["7", "8", "9", "10", "11", "12"],
  },
  {
    id: "4",
    title: "Hijab Collection - Emerald Green",
    category: "Islamic Wear",
    price: 45,
    originalPrice: null,
    rating: 4.7,
    reviews: 128,
    description:
      "Beautiful emerald green hijab made from premium quality fabric. Soft, breathable, and easy to style for everyday wear.",
    details: [
      "Premium quality fabric",
      "Soft and breathable",
      "Easy to style",
      "Multiple styling options",
      "Machine washable",
    ],
    images: ["/elegant-hijab-emerald.jpg", "/elegant-hijab-emerald.jpg"],
    colors: ["Emerald", "Navy", "Black", "Beige"],
    sizes: ["One Size"],
  },
  {
    id: "5",
    title: "Unisex Oversized Sweater",
    category: "Unisex",
    price: 75,
    originalPrice: null,
    rating: 4.5,
    reviews: 67,
    description:
      "Cozy oversized sweater perfect for cooler weather. Features a relaxed fit and soft fabric that keeps you warm and comfortable.",
    details: [
      "Soft, cozy fabric",
      "Oversized fit",
      "Warm and comfortable",
      "Easy to care for",
      "Versatile styling",
    ],
    images: ["/oversized-sweater.png", "/oversized-sweater.png"],
    colors: ["Cream", "Grey", "Navy", "Beige"],
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: "6",
    title: "Women Casual Sneakers",
    category: "Footwear",
    price: 99,
    originalPrice: 129,
    rating: 4.8,
    reviews: 189,
    description:
      "Comfortable and stylish casual sneakers designed for everyday wear. Perfect combination of comfort and fashion.",
    details: [
      "Comfortable cushioning",
      "Durable construction",
      "Breathable material",
      "Versatile design",
      "Easy to clean",
    ],
    images: ["/women-casual-sneakers.jpg", "/women-casual-sneakers.jpg"],
    colors: ["White", "Black", "Beige"],
    sizes: ["6", "7", "8", "9", "10"],
  },
  {
    id: "7",
    title: "Elegant Long Sleeve Abaya",
    category: "Islamic Wear",
    price: 115,
    originalPrice: null,
    rating: 4.7,
    reviews: 156,
    description:
      "Elegant long sleeve abaya with modern design. Features flowing fabric and comfortable fit for everyday elegance.",
    details: [
      "Flowing fabric",
      "Comfortable fit",
      "Modern design",
      "Easy to maintain",
      "Available in multiple colors",
    ],
    images: ["/elegant-abaya-dress.jpg", "/elegant-abaya-front.jpg"],
    colors: ["Black", "Navy", "Grey", "Beige"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: "8",
    title: "Unisex Neutral Blazer",
    category: "Unisex",
    price: 125,
    originalPrice: null,
    rating: 4.6,
    reviews: 98,
    description:
      "Classic neutral blazer that works for everyone. Perfect for professional settings or smart casual occasions.",
    details: [
      "Classic design",
      "Premium fabric",
      "Tailored fit",
      "Versatile styling",
      "Professional appearance",
    ],
    images: ["/unisex-linen-shirt.jpg"],
    colors: ["Navy", "Black", "Grey", "Beige"],
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: "9",
    title: "Premium Leather Boots",
    category: "Footwear",
    price: 165,
    originalPrice: 220,
    rating: 4.9,
    reviews: 201,
    description:
      "Premium quality leather boots with superior craftsmanship. Durable, comfortable, and stylish for any occasion.",
    details: [
      "Genuine leather",
      "Durable construction",
      "Comfortable fit",
      "Classic design",
      "Long-lasting quality",
    ],
    images: ["/comfortable-leather-loafers.jpg"],
    colors: ["Brown", "Black", "Tan"],
    sizes: ["7", "8", "9", "10", "11", "12"],
  },
]

export default function ProductDetailPage({ params }: PageProps) {
  const { id } = use(params)
  const { addItem } = useCart()
  const { toggle, isWishlisted } = useWishlist()

  // Find the product by ID
  const product = productsDatabase.find((p) => p.id === id)

  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "M")
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || "")
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  // If product not found, show error
  if (!product) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background">
          <div className="bg-cool-grey">
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
              <Link
                href="/products"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                ← Back to Products
              </Link>
            </div>
          </div>
          <section className="max-w-7xl mx-auto px-4 md:px-8 py-20 text-center">
            <div className="text-5xl mb-4">❌</div>
            <h1 className="text-2xl font-serif font-bold text-secondary mb-4">Product Not Found</h1>
            <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
            <Link href="/products" className="btn-primary">
              Browse All Products
            </Link>
          </section>
        </main>
        <Footer />
      </>
    )
  }

  // Update size and color when product changes
  useEffect(() => {
    if (product) {
      if (product.sizes.length > 0 && !product.sizes.includes(selectedSize)) {
        setSelectedSize(product.sizes[0])
      }
      if (product.colors.length > 0 && !product.colors.includes(selectedColor)) {
        setSelectedColor(product.colors[0])
      }
    }
  }, [product?.id, selectedSize, selectedColor])

  // Get related products (same category, excluding current product)
  const relatedProducts = productsDatabase
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3)
    .map((p) => ({
      id: p.id,
      title: p.title,
      price: p.price,
      image: p.images[0] || "/placeholder.svg",
    }))

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      quantity,
      image: product.images[0],
      size: selectedSize,
      color: selectedColor,
    })
    toast({
      title: "Added to cart",
      description: `${product.title} (${quantity}x) has been added to your cart`,
    })
    setQuantity(1)
  }

  const handleWishlistToggle = () => {
    toggle(product.id)
    toast({
      title: isWishlisted(product.id) ? "Removed from wishlist" : "Added to wishlist",
      description: isWishlisted(product.id) ? `${product.title} has been removed` : `${product.title} has been saved`,
    })
  }

  return (
    <>
      <Header />

      <main className="min-h-screen bg-background">
        {/* Breadcrumb */}
        <div className="bg-cool-grey">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
            <Link
              href="/products"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Back to Products
            </Link>
          </div>
        </div>

        {/* Product Details */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16">
            {/* Images */}
            <div className="order-2 md:order-1">
              <div className="mb-4 rounded-xl overflow-hidden bg-cool-grey aspect-square">
                <img
                  src={product.images[selectedImageIndex] || product.images[0] || "/placeholder.svg"}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`rounded-lg overflow-hidden aspect-square border-2 transition-colors ${
                      selectedImageIndex === idx ? "border-primary" : "border-transparent hover:border-primary/50"
                    }`}
                  >
                    <img
                      src={img || "/placeholder.svg"}
                      alt={`Product ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="order-1 md:order-2">
              <div className="mb-6">
                <p className="text-label text-muted-foreground mb-3">{product.category}</p>
                <h1 className="text-h1 mb-4">{product.title}</h1>

                {/* Rating */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={
                          i < Math.floor(product.rating) ? "text-accent text-lg" : "text-muted-foreground text-lg"
                        }
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="mb-8">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl font-bold text-accent">${product.price}</span>
                  {product.originalPrice && (
                    <>
                  <span className="text-xl text-muted-foreground line-through">${product.originalPrice}</span>
                      {discount > 0 && (
                  <span className="bg-accent text-secondary px-3 py-1 rounded-lg font-bold">Save {discount}%</span>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-body mb-6 text-muted-foreground leading-relaxed">{product.description}</p>

              {/* Features */}
              <div className="mb-8 pb-8 border-b border-border">
                <h3 className="font-semibold text-secondary mb-4">Key Features</h3>
                <ul className="space-y-2">
                  {product.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-foreground">
                      <span className="w-2 h-2 bg-primary rounded-full" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Options */}
              <div className="mb-8">
                {product.colors.length > 0 && (
                <div className="mb-6">
                    <label className="block text-sm font-semibold text-secondary mb-3">
                      Color: {selectedColor || product.colors[0]}
                    </label>
                  <div className="flex gap-3">
                      {product.colors.map((color) => {
                        const colorMap: Record<string, string> = {
                          Emerald: "#0F8A65",
                          Navy: "#0C1A2E",
                          Black: "#000000",
                          Gold: "#D4A657",
                          Beige: "#F5F5DC",
                          White: "#FFFFFF",
                          Grey: "#808080",
                          Cream: "#FFFDD0",
                          Olive: "#808000",
                          Brown: "#8B4513",
                          Tan: "#D2B48C",
                        }
                        return (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-12 h-12 rounded-lg border-2 transition-all ${
                              (selectedColor || product.colors[0]) === color
                                ? "border-primary"
                                : "border-border hover:border-primary/50"
                        }`}
                        title={color}
                      >
                        <div
                              className="w-full h-full rounded-[6px]"
                              style={{ backgroundColor: colorMap[color] || "#CCCCCC" }}
                        />
                      </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                {product.sizes.length > 0 && (
                <div>
                    <label className="block text-sm font-semibold text-secondary mb-3">
                      Size: {selectedSize || product.sizes[0]}
                    </label>
                  <div className="grid grid-cols-3 gap-3">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`py-3 rounded-lg border-2 font-semibold transition-all ${
                            (selectedSize || product.sizes[0]) === size
                            ? "bg-primary text-white border-primary"
                            : "border-border text-foreground hover:border-primary"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                )}
              </div>

              {/* Quantity & Add to Cart */}
              <div className="mb-8 flex gap-4">
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 hover:bg-cool-grey transition-colors"
                  >
                    −
                  </button>
                  <span className="px-6 py-3 font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 hover:bg-cool-grey transition-colors"
                  >
                    +
                  </button>
                </div>

                <button onClick={handleAddToCart} className="flex-1 btn-primary flex items-center justify-center gap-2">
                  🛍️ Add to Cart
                </button>

                <button
                  onClick={handleWishlistToggle}
                  className={`px-6 py-3 rounded-lg border-2 transition-all ${
                    isWishlisted(product.id)
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-accent"
                  }`}
                  aria-label={isWishlisted(product.id) ? "Remove from wishlist" : "Add to wishlist"}
                >
                  {isWishlisted(product.id) ? "❤️" : "🤍"}
                </button>
              </div>

              {/* Info */}
              <div className="space-y-3 pt-8 border-t border-border">
                <div className="flex items-center gap-3 text-foreground">
                  <span className="text-lg">🚚</span>
                  <span className="text-sm">Free shipping on orders over $100</span>
                </div>
                <div className="flex items-center gap-3 text-foreground">
                  <span className="text-lg">🔒</span>
                  <span className="text-sm">30-day hassle-free returns</span>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-20 pt-20 border-t border-border">
            <h2 className="text-h2 mb-12">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((prod) => (
                <Link key={prod.id} href={`/products/${prod.id}`} className="card-base group">
                  <div className="mb-4 overflow-hidden rounded-lg aspect-square bg-cool-grey">
                    <img
                      src={prod.image || "/placeholder.svg"}
                      alt={prod.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-serif font-semibold text-secondary mb-2">{prod.title}</h3>
                  <p className="text-lg font-bold text-accent">${prod.price}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
