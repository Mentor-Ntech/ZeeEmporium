"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import Link from "next/link"
import { useCart } from "@/hooks/use-cart"

export default function CartPage() {
  const { cart, removeItem, updateQuantity } = useCart()

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 100 ? 0 : 10
  const tax = Math.round(subtotal * 0.1 * 100) / 100
  const total = subtotal + shipping + tax

  return (
    <>
      <Header />

      <main className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-secondary text-white py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h1 className="text-4xl md:text-5xl font-serif font-bold">Shopping Cart</h1>
          </div>
        </div>

        {/* Cart Content */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          {cart.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="space-y-6">
                  {cart.map((item) => {
                    // Generate unique cart item ID for key and operations
                    const cartItemId = item.cartItemId || `${item.id}-${item.size || "nosize"}-${item.color || "nocolor"}`
                    return (
                      <div key={cartItemId} className="card-base flex gap-6">
                        {/* Image */}
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden bg-cool-grey flex-shrink-0">
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-serif font-bold text-secondary mb-2">{item.title}</h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              Size: {item.size || "N/A"} • Color: {item.color || "N/A"}
                            </p>
                          </div>

                          {/* Quantity & Price */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center border border-border rounded-lg">
                              <button
                                onClick={() => updateQuantity(cartItemId, item.quantity - 1)}
                                className="px-3 py-2 hover:bg-cool-grey transition-colors"
                                aria-label="Decrease quantity"
                              >
                                −
                              </button>
                              <span className="px-4 py-2 font-semibold text-sm">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(cartItemId, item.quantity + 1)}
                                className="px-3 py-2 hover:bg-cool-grey transition-colors"
                                aria-label="Increase quantity"
                              >
                                +
                              </button>
                            </div>

                            <div className="text-right">
                              <p className="text-lg font-bold text-accent">${(item.price * item.quantity).toFixed(2)}</p>
                              <p className="text-xs text-muted-foreground">${item.price} each</p>
                            </div>
                          </div>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeItem(cartItemId)}
                          className="self-start p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                          aria-label="Remove item from cart"
                        >
                          🗑️
                        </button>
                      </div>
                    )
                  })}
                </div>

                {/* Continue Shopping */}
                <Link href="/products" className="mt-8 btn-secondary inline-block">
                  Continue Shopping
                </Link>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="card-base sticky top-24">
                  <h2 className="font-serif font-bold text-secondary text-lg mb-6">Order Summary</h2>

                  <div className="space-y-4 pb-6 border-b border-border">
                    <div className="flex justify-between text-foreground">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-foreground">
                      <span>Shipping</span>
                      <span className={shipping === 0 ? "text-primary font-semibold" : ""}>
                        {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-foreground">
                      <span>Tax</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between text-lg font-bold text-secondary mt-6 mb-8">
                    <span>Total</span>
                    <span className="text-accent">${total.toFixed(2)}</span>
                  </div>

                  <Link href="/checkout" className="btn-primary w-full text-center block">
                    Proceed to Checkout
                  </Link>

                  <p className="text-xs text-muted-foreground text-center mt-4">Free shipping on orders over $100</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-24 h-24 bg-cool-grey rounded-full flex items-center justify-center mb-6 text-5xl">
                🛍️
              </div>
              <h2 className="text-2xl font-serif font-bold text-secondary mb-2">Your Cart is Empty</h2>
              <p className="text-muted-foreground mb-8">Add items to get started with your shopping</p>
              <Link href="/products" className="btn-primary">
                Start Shopping
              </Link>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  )
}
