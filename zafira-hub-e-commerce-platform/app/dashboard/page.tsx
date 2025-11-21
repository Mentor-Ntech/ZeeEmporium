"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import Link from "next/link"
import { getWhatsAppUrl } from "@/lib/constants"

export default function DashboardPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-secondary text-white py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">My Dashboard</h1>
            <p className="text-white/80">Manage your account and track your orders</p>
          </div>
        </div>

        {/* Dashboard Content */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
            {/* Account Overview */}
            <div className="card-base md:col-span-2">
              <h2 className="text-h3 mb-8">Account Overview</h2>

              <div className="bg-gradient-to-r from-primary to-primary/80 text-white rounded-xl p-8 mb-8">
                <p className="text-white/80 mb-2">Welcome Back!</p>
                <p className="text-3xl font-bold mb-4">Track Your Orders</p>
                <p className="text-white/70 text-sm">View order status, track shipments, and manage your purchases</p>
              </div>

              <div className="space-y-4">
                <Link href="/account/orders" className="btn-primary w-full text-center block">
                  View My Orders
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full text-center block"
                >
                  Contact Support
                </a>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="space-y-6">
              <div className="card-base">
                <p className="text-label text-muted-foreground mb-2">Total Orders</p>
                <p className="text-3xl font-bold text-secondary">0</p>
              </div>
              <div className="card-base">
                <p className="text-label text-muted-foreground mb-2">Wishlist Items</p>
                <p className="text-3xl font-bold text-accent">0</p>
              </div>
              <div className="card-base">
                <p className="text-label text-muted-foreground mb-2">Member Since</p>
                <p className="text-lg font-semibold text-secondary">Today</p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card-base mb-12">
            <h2 className="text-h3 mb-8">Recent Activity</h2>

            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 bg-cool-grey rounded-full flex items-center justify-center mb-4 text-3xl">
                📊
              </div>
              <p className="text-muted-foreground">No recent activity yet</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/account" className="card-base hover:shadow-medium transition-shadow">
              <div className="text-3xl mb-4">👤</div>
              <h3 className="font-serif font-bold text-secondary mb-2">My Account</h3>
              <p className="text-muted-foreground text-sm">View and edit your profile information</p>
            </Link>

            <Link href="/cart" className="card-base hover:shadow-medium transition-shadow">
              <div className="text-3xl mb-4">🛍️</div>
              <h3 className="font-serif font-bold text-secondary mb-2">Shopping Cart</h3>
              <p className="text-muted-foreground text-sm">Review items in your cart</p>
            </Link>

            <Link href="/wishlist" className="card-base hover:shadow-medium transition-shadow">
              <div className="text-3xl mb-4">♡</div>
              <h3 className="font-serif font-bold text-secondary mb-2">Wishlist</h3>
              <p className="text-muted-foreground text-sm">View your saved items</p>
            </Link>

            <Link href="/products" className="card-base hover:shadow-medium transition-shadow">
              <div className="text-3xl mb-4">📦</div>
              <h3 className="font-serif font-bold text-secondary mb-2">Shop</h3>
              <p className="text-muted-foreground text-sm">Continue shopping for more items</p>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
