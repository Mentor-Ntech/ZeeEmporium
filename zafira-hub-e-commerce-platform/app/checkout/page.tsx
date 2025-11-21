"use client"

import type React from "react"
import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { useCart } from "@/hooks/use-cart"
import { useRouter } from "next/navigation"

export default function CheckoutPage() {
  const router = useRouter()
  const { cart, total, clearCart } = useCart()
  const [step, setStep] = useState<"shipping" | "payment" | "review">("shipping")
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    cardName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCVC: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 100 ? 0 : 10
  const tax = Math.round(subtotal * 0.1 * 100) / 100
  const orderTotal = subtotal + shipping + tax

  const steps = [
    { id: "shipping", label: "Shipping", number: 1 },
    { id: "payment", label: "Payment", number: 2 },
    { id: "review", label: "Review", number: 3 },
  ]

  const validateShipping = () => {
    const required = ["firstName", "lastName", "email", "phone", "address", "city", "state", "zipCode", "country"]
    return required.every((field) => formData[field as keyof typeof formData])
  }

  const validatePayment = () => {
    const required = ["cardName", "cardNumber", "cardExpiry", "cardCVC"]
    return required.every((field) => formData[field as keyof typeof formData])
  }

  const handlePlaceOrder = () => {
    if (!validateShipping() || !validatePayment()) {
      alert("Please fill in all required fields")
      return
    }

    const order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      items: cart,
      shipping: formData,
      total: orderTotal,
      status: "confirmed",
    }
    
    // Save to orders history
    const existingOrders = JSON.parse(localStorage.getItem("orders") || "[]")
    existingOrders.push(order)
    localStorage.setItem("orders", JSON.stringify(existingOrders))
    localStorage.setItem("lastOrder", JSON.stringify(order))
    
    // Clear cart
    clearCart()
    
    router.push("/order-confirmation")
  }

  return (
    <>
      <Header />

      <main className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-secondary text-white py-8 md:py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Checkout</h1>
            <div className="flex gap-2">
              {steps.map((s, idx) => (
                <div key={s.id} className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                      step === s.id ? "bg-accent text-secondary" : "bg-white/20 text-white"
                    }`}
                  >
                    {s.number}
                  </div>
                  <span className="hidden sm:inline text-sm">{s.label}</span>
                  {idx < steps.length - 1 && <span className="ml-2">›</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Checkout Content */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              {/* Shipping */}
              {step === "shipping" && (
                <div className="card-base mb-8">
                  <h2 className="text-h3 mb-8">Shipping Address</h2>

                  <form className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="firstName"
                        placeholder="First Name"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="input-base col-span-1"
                        required
                      />
                      <input
                        type="text"
                        name="lastName"
                        placeholder="Last Name"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="input-base col-span-1"
                        required
                      />
                    </div>

                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="input-base w-full"
                      required
                    />

                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="input-base w-full"
                      required
                    />

                    <input
                      type="text"
                      name="address"
                      placeholder="Street Address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="input-base w-full"
                      required
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="city"
                        placeholder="City"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="input-base"
                        required
                      />
                      <input
                        type="text"
                        name="state"
                        placeholder="State"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="input-base"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="zipCode"
                        placeholder="ZIP Code"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        className="input-base"
                        required
                      />
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className="input-base"
                        required
                      >
                        <option value="">Select Country</option>
                        <option value="UAE">United Arab Emirates</option>
                        <option value="US">United States</option>
                        <option value="UK">United Kingdom</option>
                        <option value="CA">Canada</option>
                      </select>
                    </div>

                    <button type="button" onClick={() => setStep("payment")} className="btn-primary w-full mt-8">
                      Continue to Payment
                    </button>
                  </form>
                </div>
              )}

              {/* Payment */}
              {step === "payment" && (
                <div className="card-base mb-8">
                  <h2 className="text-h3 mb-8">Payment Information</h2>

                  <form className="space-y-6">
                    <input
                      type="text"
                      name="cardName"
                      placeholder="Name on Card"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      className="input-base w-full"
                      required
                    />

                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="Card Number"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      className="input-base w-full"
                      required
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="cardExpiry"
                        placeholder="MM/YY"
                        value={formData.cardExpiry}
                        onChange={handleInputChange}
                        className="input-base"
                        required
                      />
                      <input
                        type="text"
                        name="cardCVC"
                        placeholder="CVC"
                        value={formData.cardCVC}
                        onChange={handleInputChange}
                        className="input-base"
                        required
                      />
                    </div>

                    <div className="flex gap-4 pt-4">
                      <button type="button" onClick={() => setStep("shipping")} className="btn-secondary flex-1">
                        Back
                      </button>
                      <button type="button" onClick={() => setStep("review")} className="btn-primary flex-1">
                        Review Order
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Review */}
              {step === "review" && (
                <div className="card-base mb-8">
                  <h2 className="text-h3 mb-8">Review Your Order</h2>

                  <div className="space-y-6 pb-8 border-b border-border">
                    <div>
                      <h3 className="font-semibold text-secondary mb-2">Shipping Address</h3>
                      <p className="text-foreground">
                        {formData.firstName} {formData.lastName}
                      </p>
                      <p className="text-foreground">{formData.address}</p>
                      <p className="text-foreground">
                        {formData.city}, {formData.state} {formData.zipCode}
                      </p>
                      <p className="text-foreground">{formData.country}</p>
                    </div>

                    <div>
                      <h3 className="font-semibold text-secondary mb-2">Payment Method</h3>
                      <p className="text-foreground">Card ending in {formData.cardNumber.slice(-4) || "****"}</p>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-8">
                    <button type="button" onClick={() => setStep("payment")} className="btn-secondary flex-1">
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={handlePlaceOrder}
                      className="btn-primary flex-1 text-center flex items-center justify-center gap-2"
                    >
                      🔒 Place Order
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="card-base sticky top-24">
                <h2 className="font-serif font-bold text-secondary text-lg mb-6">Order Summary</h2>

                <div className="space-y-3 pb-6 border-b border-border text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className={shipping === 0 ? "text-primary font-semibold" : ""}>
                      {shipping === 0 ? "Free" : `$${shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between text-lg font-bold mt-6 mb-8">
                  <span>Total</span>
                  <span className="text-accent">${orderTotal.toFixed(2)}</span>
                </div>

                <div className="bg-cool-grey p-4 rounded-lg text-xs text-muted-foreground">
                  <p className="mb-3 font-semibold text-foreground">Order Items ({cart.length})</p>
                  <ul className="space-y-2">
                    {cart.map((item) => {
                      const cartItemId = item.cartItemId || `${item.id}-${item.size || "nosize"}-${item.color || "nocolor"}`
                      return (
                        <li key={cartItemId}>
                          {item.title} {item.size && `(${item.size})`} {item.color && `- ${item.color}`} x{item.quantity}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
