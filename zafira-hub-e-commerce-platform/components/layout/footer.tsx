import Link from "next/link"
import { getWhatsAppUrl } from "@/lib/constants"

export function Footer() {
  return (
    <footer className="bg-secondary text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-16 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">Zee Emporium</h3>
            <p className="text-white/70 leading-relaxed">
              Premium Islamic and unisex fashion for the modern lifestyle.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-serif font-bold mb-6 text-accent">Shop</h4>
            <div className="flex flex-col gap-3">
              <Link href="/products" className="text-white/70 hover:text-accent transition-colors">
                All Products
              </Link>
              <Link href="/categories/islamic-wear" className="text-white/70 hover:text-accent transition-colors">
                Islamic Wear
              </Link>
              <Link href="/categories/unisex" className="text-white/70 hover:text-accent transition-colors">
                Unisex
              </Link>
              <Link href="/categories/footwear" className="text-white/70 hover:text-accent transition-colors">
                Footwear
              </Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-serif font-bold mb-6 text-accent">Support</h4>
            <div className="flex flex-col gap-3">
              <Link href="/about" className="text-white/70 hover:text-accent transition-colors">
                About Us
              </Link>
              <Link href="/contact" className="text-white/70 hover:text-accent transition-colors">
                Contact
              </Link>
              <Link href="/faq" className="text-white/70 hover:text-accent transition-colors">
                FAQ
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-bold mb-6 text-accent">Contact Us</h4>
            <div className="flex flex-col gap-4">
              <a href="tel:+1234567890" className="text-white/70 hover:text-accent transition-colors">
                📞 +1 (234) 567-890
              </a>
              <a href="mailto:hello@zeeemporium.com" className="text-white/70 hover:text-accent transition-colors">
                ✉️ hello@zeeemporium.com
              </a>
              <div className="text-white/70">📍 123 Fashion Street, Dubai, UAE</div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-sm">&copy; 2025 Zee Emporium. All rights reserved.</p>
            <div className="flex gap-8">
              <Link href="/privacy" className="text-white/50 hover:text-accent text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-white/50 hover:text-accent text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-primary hover:bg-primary/90 text-white p-4 rounded-full shadow-deep transition-all duration-300 hover:scale-110 animate-pulse z-40 text-2xl flex items-center justify-center w-16 h-16"
        aria-label="Contact us on WhatsApp"
      >
        💬
      </a>
    </footer>
  )
}
