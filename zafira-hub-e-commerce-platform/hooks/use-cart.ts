"use client"

import { useState, useEffect } from "react"

export interface CartItem {
  id: string
  title: string
  price: number
  quantity: number
  image: string
  size?: string
  color?: string
  cartItemId?: string // Unique identifier for cart items (id + size + color)
}

// Generate unique cart item ID
const getCartItemId = (id: string, size?: string, color?: string) => {
  return `${id}-${size || "nosize"}-${color || "nocolor"}`
}

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("cart")
    if (saved) {
      const parsedCart = JSON.parse(saved)
      // Ensure all items have cartItemId for backward compatibility
      const cartWithIds = parsedCart.map((item: CartItem) => ({
        ...item,
        cartItemId: item.cartItemId || getCartItemId(item.id, item.size, item.color),
      }))
      setCart(cartWithIds)
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("cart", JSON.stringify(cart))
    }
  }, [cart, mounted])

  const addItem = (item: CartItem) => {
    const cartItemId = getCartItemId(item.id, item.size, item.color)
    setCart((prev) => {
      const existing = prev.find((p) => {
        const existingId = p.cartItemId || getCartItemId(p.id, p.size, p.color)
        return existingId === cartItemId
      })
      if (existing) {
        return prev.map((p) => {
          const existingId = p.cartItemId || getCartItemId(p.id, p.size, p.color)
          return existingId === cartItemId
            ? { ...p, quantity: p.quantity + item.quantity }
            : p
        })
      }
      return [...prev, { ...item, cartItemId }]
    })
  }

  const removeItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => {
      const itemId = item.cartItemId || getCartItemId(item.id, item.size, item.color)
      return itemId !== cartItemId
    }))
  }

  const updateQuantity = (cartItemId: string, quantity: number) => {
    setCart((prev) =>
      quantity <= 0
        ? prev.filter((item) => {
            const itemId = item.cartItemId || getCartItemId(item.id, item.size, item.color)
            return itemId !== cartItemId
          })
        : prev.map((item) => {
            const itemId = item.cartItemId || getCartItemId(item.id, item.size, item.color)
            return itemId === cartItemId ? { ...item, quantity } : item
          }),
    )
  }

  const clearCart = () => {
    setCart([])
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const count = cart.reduce((sum, item) => sum + item.quantity, 0)

  return { cart, addItem, removeItem, updateQuantity, clearCart, total, count }
}
