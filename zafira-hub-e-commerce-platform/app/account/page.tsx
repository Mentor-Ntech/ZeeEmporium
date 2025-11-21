"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import Link from "next/link"
import { useWishlist } from "@/hooks/use-wishlist"

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<"profile" | "orders" | "wishlist" | "settings">("profile")
  const [orders, setOrders] = useState<any[]>([])
  const { wishlist } = useWishlist()

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders") || "[]")
    setOrders(savedOrders.reverse()) // Most recent first
  }, [])

  const userProfile = {
    name: "Welcome to Your Account",
    email: "your.email@example.com",
    phone: "+1 (555) 123-4567",
    address: "123 Fashion Street, New York, NY 10001",
  }

  const allProducts = [
    { id: "1", title: "Premium Abaya with Gold Embroidery", price: 129, image: "/elegant-abaya-dress.jpg" },
    { id: "2", title: "Unisex Modest Linen Shirt", price: 89, image: "/unisex-linen-shirt.jpg" },
    { id: "3", title: "Comfortable Leather Loafers", price: 145, image: "/comfortable-leather-loafers.jpg" },
    { id: "4", title: "Hijab Collection - Emerald Green", price: 45, image: "/elegant-hijab-emerald.jpg" },
    { id: "5", title: "Unisex Oversized Sweater", price: 75, image: "/oversized-sweater.png" },
    { id: "6", title: "Women Casual Sneakers", price: 99, image: "/women-casual-sneakers.jpg" },
  ]

  const wishlistItems = allProducts.filter((p) => wishlist.includes(p.id))

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "text-primary"
      case "In Transit":
        return "text-accent"
      case "Processing":
        return "text-secondary"
      default:
        return "text-foreground"
    }
  }

  return (
    <>
      <Header />

      <main className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-secondary text-white py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h1 className="text-4xl md:text-5xl font-serif font-bold">My Account</h1>
            <p className="text-white/80 mt-2">Manage your profile, orders, and preferences</p>
          </div>
        </div>

        {/* Account Content */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
            {/* Sidebar */}
            <aside className="md:col-span-1">
              <nav className="space-y-2">
                {[
                  { id: "profile", label: "Profile", emoji: "👤" },
                  { id: "orders", label: "Orders", emoji: "📦" },
                  { id: "wishlist", label: "Wishlist", emoji: "♡" },
                  { id: "settings", label: "Settings", emoji: "⚙️" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === item.id ? "bg-primary text-white" : "text-foreground hover:bg-cool-grey"
                    }`}
                  >
                    <span className="text-lg">{item.emoji}</span>
                    {item.label}
                  </button>
                ))}
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-colors">
                  <span className="text-lg">🚪</span>
                  Logout
                </button>
              </nav>
            </aside>

            {/* Main Content */}
            <div className="md:col-span-3">
              {/* Profile */}
              {activeTab === "profile" && (
                <div className="card-base">
                  <h2 className="text-h2 mb-8">Profile Information</h2>

                  <div className="mb-12">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/60 rounded-full flex items-center justify-center mb-4 text-3xl">
                      👤
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-secondary mb-2">{userProfile.name}</h3>
                    <p className="text-muted-foreground">Premium Member</p>
                  </div>

                  <div className="space-y-6 pb-8 border-b border-border">
                    <div>
                      <label className="block text-sm font-semibold text-secondary mb-2">Email</label>
                      <p className="text-foreground">{userProfile.email}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-secondary mb-2">Phone</label>
                      <p className="text-foreground">{userProfile.phone}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-secondary mb-2">Address</label>
                      <p className="text-foreground">{userProfile.address}</p>
                    </div>
                  </div>

                  <button className="btn-primary mt-8">Edit Profile</button>
                </div>
              )}

              {/* Orders */}
              {activeTab === "orders" && (
                <div>
                  <h2 className="text-h2 mb-8">Your Orders</h2>

                  {orders.length > 0 ? (
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <Link key={order.id} href={`/account/orders/${order.id}`}>
                          <div className="card-base hover:shadow-medium transition-shadow cursor-pointer">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                              <div className="flex-1">
                                <p className="font-semibold text-secondary">{order.id}</p>
                                <p className="text-sm text-muted-foreground">
                                  Ordered on {new Date(order.date).toLocaleDateString()}
                                </p>
                              </div>

                              <div className="flex flex-col md:flex-row md:items-center md:gap-8 gap-2">
                                <div>
                                  <p className="text-sm text-muted-foreground">{order.items?.length || 0} item(s)</p>
                                  <p className="font-bold text-accent">${order.total?.toFixed(2) || "0.00"}</p>
                                </div>

                                <div className="flex items-center justify-between md:justify-start gap-4">
                                  <span className={`font-semibold ${getStatusColor(order.status || "Processing")}`}>
                                    {order.status || "Processing"}
                                  </span>
                                  <span className="text-muted-foreground">→</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="card-base text-center py-12">
                      <div className="text-5xl mb-4">📦</div>
                      <p className="text-muted-foreground">You haven't placed any orders yet</p>
                      <Link href="/products" className="btn-primary mt-6 inline-block">
                        Start Shopping
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {/* Wishlist */}
              {activeTab === "wishlist" && (
                <div>
                  <h2 className="text-h2 mb-8">My Wishlist</h2>

                  {wishlistItems.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {wishlistItems.map((item) => (
                        <Link key={item.id} href={`/products/${item.id}`}>
                          <div className="card-base group">
                            <div className="mb-4 overflow-hidden rounded-lg aspect-square bg-cool-grey">
                              <img
                                src={item.image || "/placeholder.svg"}
                                alt={item.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <h3 className="font-serif font-semibold text-secondary mb-2 line-clamp-2">{item.title}</h3>
                            <p className="text-lg font-bold text-accent mb-4">${item.price}</p>
                            <button className="btn-primary w-full text-sm">Add to Cart</button>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="card-base text-center py-12">
                      <div className="text-5xl mb-4">♡</div>
                      <p className="text-muted-foreground">Your wishlist is empty</p>
                      <Link href="/products" className="btn-primary mt-6 inline-block">
                        Start Shopping
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {/* Settings */}
              {activeTab === "settings" && (
                <div className="card-base">
                  <h2 className="text-h2 mb-8">Account Settings</h2>

                  <div className="space-y-6">
                    <div className="pb-6 border-b border-border">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-secondary">Email Notifications</h3>
                        <input type="checkbox" defaultChecked className="w-5 h-5 accent-primary" />
                      </div>
                      <p className="text-sm text-muted-foreground">Receive updates about orders and promotions</p>
                    </div>

                    <div className="pb-6 border-b border-border">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-secondary">SMS Notifications</h3>
                        <input type="checkbox" className="w-5 h-5 accent-primary" />
                      </div>
                      <p className="text-sm text-muted-foreground">Get SMS updates for your orders</p>
                    </div>

                    <div className="pb-6 border-b border-border">
                      <h3 className="font-semibold text-secondary mb-4">Danger Zone</h3>
                      <button className="btn-outline border-destructive text-destructive hover:bg-destructive/10">
                        Delete Account
                      </button>
                    </div>
                  </div>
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
