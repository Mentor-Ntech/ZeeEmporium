"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import Link from "next/link"
import { useWishlist } from "@/hooks/use-wishlist"
import { useCart } from "@/hooks/use-cart"
import { toast } from "@/hooks/use-toast"

export default function WishlistPage() {
  const { wishlist, toggle } = useWishlist()
  const { addItem } = useCart()

  const products = [
    {
      id: "1",
      title: "Premium Abaya with Gold Embroidery",
      price: 129,
      image: "/elegant-abaya-dress.jpg",
      originalPrice: 179,
    },
    { id: "2", title: "Unisex Modest Linen Shirt", price: 89, image: "/unisex-linen-shirt.jpg" },
    {
      id: "3",
      title: "Comfortable Leather Loafers",
      price: 145,
      image: "/comfortable-leather-loafers.jpg",
      originalPrice: 195,
    },
    { id: "4", title: "Hijab Collection - Emerald Green", price: 45, image: "/elegant-hijab-emerald.jpg" },
    { id: "5", title: "Unisex Oversized Sweater", price: 75, image: "/oversized-sweater.png" },
    { id: "6", title: "Women Casual Sneakers", price: 99, image: "/women-casual-sneakers.jpg", originalPrice: 129 },
  ]

  const wishlisted = products.filter((p) => wishlist.includes(p.id))

  const handleRemoveFromWishlist = (id: string, title: string) => {
    toggle(id)
    toast({
      title: "Removed from wishlist",
      description: `${title} has been removed`,
    })
  }

  const handleAddToCart = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      quantity: 1,
      image: product.image,
    })
    toast({
      title: "Added to cart",
      description: `${product.title} has been added to your cart`,
    })
  }

  return (
    <>
      <Header />

      <main className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-secondary text-white py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h1 className="text-4xl md:text-5xl font-serif font-bold">My Wishlist</h1>
            <p className="text-white/80 mt-2">Items you've saved for later</p>
          </div>
        </div>

        {/* Wishlist Content */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          {wishlisted.length > 0 ? (
            <div>
              <p className="text-muted-foreground mb-8">You have {wishlisted.length} item(s) in your wishlist</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {wishlisted.map((product) => (
                  <Link key={product.id} href={`/products/${product.id}`}>
                    <div className="card-base group">
                      <div className="relative mb-4 overflow-hidden rounded-lg bg-cool-grey aspect-square">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {product.originalPrice && (
                          <div className="absolute top-3 right-3 bg-accent text-secondary px-3 py-1 rounded-lg font-bold text-sm">
                            -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                          </div>
                        )}
                        <button
                          onClick={(e) => {
                            e.preventDefault()
                            handleRemoveFromWishlist(product.id, product.title)
                          }}
                          className="absolute top-3 left-3 bg-white p-2 rounded-lg transition-colors z-10"
                          aria-label="Remove from wishlist"
                        >
                          ❤️
                        </button>
                      </div>
                      <h3 className="font-serif font-semibold text-secondary mb-3 line-clamp-2">{product.title}</h3>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-xl font-bold text-accent">${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                        )}
                      </div>
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          handleAddToCart(product)
                        }}
                        className="btn-primary w-full text-sm"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-24 h-24 bg-cool-grey rounded-full flex items-center justify-center mb-6 text-5xl">
                ♡
              </div>
              <h2 className="text-2xl font-serif font-bold text-secondary mb-2">Your Wishlist is Empty</h2>
              <p className="text-muted-foreground mb-8 text-center">Save items you love to view them later</p>
              <Link href="/products" className="btn-primary">
                Continue Shopping
              </Link>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  )
}
