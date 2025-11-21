"use client"

import Link from "next/link"
import { useWishlist } from "@/hooks/use-wishlist"
import { useCart } from "@/hooks/use-cart"
import { toast } from "@/hooks/use-toast"

interface ProductCardProps {
  id: string
  title: string
  image: string
  price: number
  originalPrice?: number
  category: string
  isFavorite?: boolean
}

export function ProductCard({
  id,
  title,
  image,
  price,
  originalPrice,
  category,
  isFavorite = false,
}: ProductCardProps) {
  const { toggle, isWishlisted } = useWishlist()
  const { addItem } = useCart()
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0
  const wishlisted = isWishlisted(id)

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggle(id)
    toast({
      title: wishlisted ? "Removed from wishlist" : "Added to wishlist",
      description: wishlisted ? `${title} has been removed` : `${title} has been saved`,
    })
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      id,
      title,
      price,
      quantity: 1,
      image,
    })
    toast({
      title: "Added to cart",
      description: `${title} has been added to your cart`,
    })
  }

  return (
    <Link href={`/products/${id}`}>
      <div className="card-base group cursor-pointer">
        {/* Image Container */}
        <div className="relative mb-4 overflow-hidden rounded-lg bg-cool-grey aspect-square">
          <img
            src={image || "/placeholder.svg?height=400&width=300"}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-3 right-3 bg-accent text-secondary px-3 py-1 rounded-lg font-bold text-sm">
              -{discount}%
            </div>
          )}

          {/* Wishlist Button */}
          <button
            className="absolute top-3 left-3 bg-white/90 hover:bg-white p-2 rounded-lg transition-colors text-lg z-10"
            onClick={handleWishlistToggle}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            {wishlisted ? "❤️" : "🤍"}
          </button>
        </div>

        {/* Content */}
        <p className="text-label text-muted-foreground mb-2">{category}</p>
        <h3 className="font-serif font-semibold text-secondary mb-3 line-clamp-2">{title}</h3>

        {/* Price */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl font-bold text-accent">${price}</span>
          {originalPrice && <span className="text-sm text-muted-foreground line-through">${originalPrice}</span>}
        </div>

        {/* CTA */}
        <button className="btn-primary w-full text-sm" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </Link>
  )
}
