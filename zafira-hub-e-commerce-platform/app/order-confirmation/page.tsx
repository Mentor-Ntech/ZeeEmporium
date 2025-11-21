"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function OrderConfirmationPage() {
  const [orderNumber, setOrderNumber] = useState("")
  const [orderDate, setOrderDate] = useState("")

  useEffect(() => {
    const order = JSON.parse(localStorage.getItem("lastOrder") || "{}")
    if (order.id) {
      setOrderNumber(order.id)
      setOrderDate(new Date(order.date).toLocaleDateString())
    }
  }, [])

  return (
    <>
      <Header />

      <main className="min-h-screen bg-background">
        <section className="max-w-2xl mx-auto px-4 md:px-8 py-20 md:py-32">
          {/* Success Icon */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 text-5xl">
              ✓
            </div>

            <h1 className="text-h1 mb-4">Thank You for Your Order!</h1>
            <p className="text-body-lg text-muted-foreground mb-2">Your order has been successfully placed.</p>
            <p className="text-body text-muted-foreground mb-8">
              A confirmation email has been sent to your registered email address.
            </p>

            {/* Order Number */}
            <div className="bg-cool-grey rounded-lg p-6 mb-12">
              <p className="text-sm text-muted-foreground mb-2">Order Number</p>
              <p className="text-2xl font-bold text-secondary font-mono">{orderNumber || "ORD-PROCESSING"}</p>
              {orderDate && <p className="text-xs text-muted-foreground mt-2">{orderDate}</p>}
            </div>
          </div>

          {/* Next Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              {
                emoji: "📧",
                title: "Confirmation Email",
                desc: "Check your email for order details and tracking info",
              },
              {
                emoji: "📦",
                title: "Preparing Order",
                desc: "We're getting your items ready to ship",
              },
              {
                emoji: "🚚",
                title: "Track Shipment",
                desc: "Track your package in real-time",
              },
            ].map((step, idx) => (
              <div key={idx} className="card-base text-center">
                <div className="text-4xl mb-4">{step.emoji}</div>
                <h3 className="font-serif font-bold text-secondary mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/account" className="btn-primary text-center">
              View My Orders
            </Link>
            <Link href="/products" className="btn-outline text-center">
              Continue Shopping
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
