"use client"

import { useEffect, useState } from "react"

/**
 * Hero Carousel Images
 * 
 * INSTRUCTIONS TO ADD YOUR IMAGES:
 * 1. Add your images to the /public folder with these exact names:
 *    - zeeshoe.png
 *    - ZeeSczrve.png
 *    - zeebabyJala.png
 *    - Zeecarve.png
 *    - babyzee.png
 *    - ZeeFineGirl.png
 * 
 * 2. Recommended image specs:
 *    - Size: 1200x1600px or similar portrait ratio
 *    - Format: PNG, JPG or WebP
 *    - Optimize images for web (compress before adding)
 * 
 * 3. If your images have different names, update the paths below
 */
const heroImages = [
  {
    src: "/zeeshoe.png",
    alt: "Premium footwear collection",
  },
  {
    src: "/ZeeSczrve.png",
    alt: "Elegant fashion collection",
  },
  {
    src: "/zeebabyJala.png",
    alt: "Children's modest fashion collection",
  },
  {
    src: "/Zeecarve.png",
    alt: "Curated fashion selection",
  },
  {
    src: "/babyzee.png",
    alt: "Baby and children's fashion",
  },
  {
    src: "/ZeeFineGirl.png",
    alt: "Beautiful modest fashion collection",
  },
]

export function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length)
        setIsTransitioning(false)
      }, 500) // Half of transition duration
    }, 5000) // Change image every 5 seconds

    return () => clearInterval(interval)
  }, [])

  const goToSlide = (index: number) => {
    if (index !== currentIndex) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentIndex(index)
        setIsTransitioning(false)
      }, 500)
    }
  }

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-deep group">
      {/* Image Container with Smooth Transitions */}
      <div className="relative w-full h-full min-h-[500px] md:min-h-[600px]">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentIndex
                ? "opacity-100 scale-100 z-10"
                : "opacity-0 scale-105 z-0"
            } ${isTransitioning && index === currentIndex ? "blur-sm" : ""}`}
            style={{
              transform: index === currentIndex ? "scale(1)" : "scale(1.05)",
            }}
          >
            <div className="relative w-full h-full">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                loading={index === 0 ? "eager" : "lazy"}
              />
              {/* Gradient Overlay for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-secondary/30 to-transparent" />
              
              {/* Subtle shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
            </div>
          </div>
        ))}
      </div>

      {/* Indicator Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2.5 rounded-full transition-all duration-500 ${
              index === currentIndex
                ? "w-8 bg-accent shadow-lg shadow-accent/50"
                : "w-2.5 bg-white/50 hover:bg-white/70 hover:w-4"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Navigation Arrows (optional, hidden on mobile) */}
      <button
        onClick={() => goToSlide((currentIndex - 1 + heroImages.length) % heroImages.length)}
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300 hover:scale-110"
        aria-label="Previous image"
      >
        <span className="text-white text-xl">←</span>
      </button>
      <button
        onClick={() => goToSlide((currentIndex + 1) % heroImages.length)}
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300 hover:scale-110"
        aria-label="Next image"
      >
        <span className="text-white text-xl">→</span>
      </button>

      {/* CSS for shimmer animation */}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
      `}</style>
    </div>
  )
}

