"use client"

import { useState } from "react"
import Link from "next/link"
import { useCart } from "@/hooks/use-cart"
import { getWhatsAppUrl } from "@/lib/constants"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { count } = useCart()

  return (
    <header className="bg-secondary text-white sticky top-0 z-50 shadow-medium">
      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center justify-between px-8 py-4 max-w-7xl mx-auto">
        <Link href="/" className="text-2xl font-serif font-bold hover:text-accent transition-colors">
          Zee Emporium
        </Link>

        <div className="flex gap-8 items-center">
          <Link href="/products" className="hover:text-accent transition-colors text-sm font-medium">
            Shop
          </Link>
          <Link href="/categories/islamic-wear" className="hover:text-accent transition-colors text-sm font-medium">
            Islamic Wear
          </Link>
          <Link href="/categories/unisex" className="hover:text-accent transition-colors text-sm font-medium">
            Unisex
          </Link>
          <Link href="/categories/footwear" className="hover:text-accent transition-colors text-sm font-medium">
            Footwear
          </Link>
        </div>

        <div className="flex items-center gap-6">
          <Link href="/search" className="p-2 hover:bg-white/10 rounded-lg transition-colors" title="Search products">
            <span className="text-lg">🔍</span>
          </Link>
          <Link href="/wishlist" className="p-2 hover:bg-white/10 rounded-lg transition-colors" title="My wishlist">
            <span className="text-lg">♡</span>
          </Link>
          <Link
            href="/cart"
            className="p-2 hover:bg-white/10 rounded-lg transition-colors relative"
            title="Shopping cart"
          >
            <span className="text-lg">🛍️</span>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-secondary text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
          <Link href="/account" className="p-2 hover:bg-white/10 rounded-lg transition-colors" title="My account">
            <span className="text-lg">👤</span>
          </Link>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#20BA5A] transition-colors text-sm flex items-center gap-2"
            title="Chat with us on WhatsApp"
          >
            <span>💬</span>
            <span className="hidden lg:inline">Chat Us</span>
          </a>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-serif font-bold">
          Zee Emporium
        </Link>

        <div className="flex items-center gap-3">
          <Link href="/cart" className="p-2 hover:bg-white/10 rounded-lg transition-colors relative">
            <span className="text-lg">🛍️</span>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-secondary text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center text-xs">
                {count}
              </span>
            )}
          </Link>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-secondary/95 border-t border-white/10">
          <nav className="flex flex-col gap-3 p-4">
            <Link
              href="/products"
              className="hover:text-accent transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Shop
            </Link>
            <Link
              href="/categories/islamic-wear"
              className="hover:text-accent transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Islamic Wear
            </Link>
            <Link
              href="/categories/unisex"
              className="hover:text-accent transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Unisex
            </Link>
            <Link
              href="/categories/footwear"
              className="hover:text-accent transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Footwear
            </Link>
            <div className="border-t border-white/10 my-2" />
            <Link
              href="/search"
              className="hover:text-accent transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Search
            </Link>
            <Link
              href="/wishlist"
              className="hover:text-accent transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Wishlist
            </Link>
            <Link
              href="/account"
              className="hover:text-accent transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Account
            </Link>
            <div className="border-t border-white/10 my-2" />
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#20BA5A] transition-colors w-full text-center flex items-center justify-center gap-2"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>💬</span>
              <span>Chat on WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
