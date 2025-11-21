"use client"

import { use, useState, useEffect } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ChevronLeft, Truck, MapPin, Calendar, DollarSign } from "lucide-react"
import Link from "next/link"

interface PageProps {
  params: Promise<{ id: string }>
}

export default function OrderDetailPage({ params }: PageProps) {
  const { id } = use(params)
  const [orderDetails, setOrderDetails] = useState<any>(null)

  useEffect(() => {
    // Try to load from localStorage first
    const savedOrders = JSON.parse(localStorage.getItem("orders") || "[]")
    const foundOrder = savedOrders.find((o: any) => o.id === id)
    
    if (foundOrder) {
      setOrderDetails({
        ...foundOrder,
        trackingNumber: `TRK-${foundOrder.id.slice(-9)}`,
        estimatedDelivery: new Date(new Date(foundOrder.date).getTime() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        subtotal: foundOrder.items?.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0) || 0,
        shipping: foundOrder.total > 100 ? 0 : 10,
        tax: Math.round((foundOrder.items?.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0) || 0) * 0.1 * 100) / 100,
      })
    } else {
      // Fallback to default data
      setOrderDetails({
        id,
        date: "2025-01-15",
        status: "Delivered",
        trackingNumber: "TRK-123456789",
        estimatedDelivery: "2025-01-18",
        items: [
          {
            id: "1",
            title: "Premium Abaya with Gold Embroidery",
            quantity: 1,
            price: 129,
            image: "/placeholder.svg?key=lbnx1",
          },
        ],
        shipping: {
          name: "Sarah Al-Rashid",
          address: "123 Fashion Street, Dubai, UAE",
          phone: "+971 50 123 4567",
        },
        subtotal: 129,
        shipping: 0,
        tax: 12.9,
        total: 141.9,
      })
    }
  }, [id])

  if (!orderDetails) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <div className="text-5xl mb-4">⏳</div>
            <p className="text-muted-foreground">Loading order details...</p>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const timeline = [
    { status: "Order Placed", date: "2025-01-15", completed: true },
    { status: "Processing", date: "2025-01-16", completed: true },
    { status: "Shipped", date: "2025-01-17", completed: true },
    { status: "Delivered", date: "2025-01-18", completed: true },
  ]

  return (
    <>
      <Header />

      <main className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-secondary text-white py-8 md:py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <Link href="/account" className="flex items-center gap-2 text-white/80 hover:text-white mb-4">
              <ChevronLeft size={18} />
              Back to Account
            </Link>
            <h1 className="text-3xl md:text-4xl font-serif font-bold">Order Details</h1>
          </div>
        </div>

        {/* Order Content */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Order Header */}
              <div className="card-base">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 pb-6 border-b border-border">
                  <div>
                    <h2 className="text-h3 mb-2">Order #{orderDetails.id}</h2>
                    <p className="text-muted-foreground">
                      Placed on {new Date(orderDetails.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground mb-1">Status</p>
                    <p className="font-bold text-success text-lg">{orderDetails.status}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { icon: Calendar, label: "Order Date", value: new Date(orderDetails.date).toLocaleDateString() },
                    { icon: Truck, label: "Tracking", value: orderDetails.trackingNumber },
                    {
                      icon: MapPin,
                      label: "Delivery",
                      value: new Date(orderDetails.estimatedDelivery).toLocaleDateString(),
                    },
                    { icon: DollarSign, label: "Total", value: `$${orderDetails.total}` },
                  ].map((item, idx) => (
                    <div key={idx}>
                      <item.icon size={24} className="text-primary mb-2" />
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                      <p className="font-semibold text-foreground text-sm">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div className="card-base">
                <h3 className="text-h3 mb-8">Order Timeline</h3>
                <div className="space-y-6">
                  {timeline.map((step, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                            step.completed ? "bg-success border-success" : "border-border"
                          }`}
                        >
                          {step.completed && <span className="text-white font-bold text-sm">✓</span>}
                        </div>
                        {idx < timeline.length - 1 && <div className="w-0.5 h-16 bg-border mt-2" />}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{step.status}</p>
                        <p className="text-sm text-muted-foreground">{new Date(step.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Items */}
              <div className="card-base">
                <h3 className="text-h3 mb-6">Order Items</h3>
                <div className="space-y-4">
                  {orderDetails.items?.map((item: any) => (
                    <div key={item.id} className="flex gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.title}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-secondary mb-1">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-accent">${(item.price * item.quantity).toFixed(2)}</p>
                        <p className="text-xs text-muted-foreground">${item.price} each</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Address */}
              <div className="card-base">
                <h3 className="text-h3 mb-4">Shipping Address</h3>
                <p className="font-semibold text-foreground mb-1">
                  {orderDetails.shipping?.firstName} {orderDetails.shipping?.lastName}
                </p>
                <p className="text-foreground mb-1">{orderDetails.shipping?.address}</p>
                <p className="text-foreground mb-1">
                  {orderDetails.shipping?.city}, {orderDetails.shipping?.state} {orderDetails.shipping?.zipCode}
                </p>
                <p className="text-foreground mb-1">{orderDetails.shipping?.country}</p>
                <p className="text-foreground">{orderDetails.shipping?.phone}</p>
              </div>
            </div>

            {/* Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="card-base sticky top-24">
                <h3 className="text-h3 mb-6">Order Summary</h3>

                <div className="space-y-4 pb-6 border-b border-border text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${orderDetails.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-primary font-semibold">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax</span>
                    <span>${orderDetails.tax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between text-lg font-bold mt-6 mb-8">
                  <span>Total</span>
                  <span className="text-accent">${orderDetails.total.toFixed(2)}</span>
                </div>

                <div className="space-y-3">
                  <button className="btn-primary w-full">Track Package</button>
                  <button className="btn-outline w-full">Contact Support</button>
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
