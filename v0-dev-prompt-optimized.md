# ZafiraHub E-commerce Platform - Complete Interface Generation

Build a production-ready React + Tailwind CSS e-commerce platform for **ZafiraHub**, an Islamic & Unisex Fashion marketplace with WhatsApp-powered checkout.

## Design System (MANDATORY)

**Colors:**
- Primary: `#0F8A65` (Emerald Green) - CTAs, buttons, active states
- Secondary: `#0C1A2E` (Deep Navy) - Navigation, headers, text
- Accent: `#D4A657` (Gold Sand) - Prices, badges, highlights
- Background: `#FAFAF9` (Soft White)
- Borders: `#EAEAEA` (Cool Grey)
- Text: `#1A1A1A` (Black Pearl), `#7D7D7D` (Dust Grey for secondary)
- Success: `#16A34A`, Error: `#DC2626`, Warning: `#FBBF24`

**Typography:**
- Headers: `Playfair Display` (serif) - 48px/36px/28px/22px
- Body: `Inter` (sans-serif) - 18px/16px/14px
- Weights: Headers 600-700, Body 400-500

**Spacing:** 8pt grid (4, 8, 12, 16, 20, 24, 32, 48, 64px)
**Buttons:** Primary - Emerald Green bg, white text, 12px radius, 12px/20px padding. Secondary - Transparent, Deep Navy border.
**Cards:** 24px padding, 12px radius, soft shadows, hover scale 1.02
**Animations:** Framer Motion, 180-250ms transitions, ease-in-out

## Required Pages & Components

### 1. Homepage
- Fixed nav bar (Deep Navy `#0C1A2E`, 64px height, white text/icons)
- Hero section: Full-width banner, overlay gradient, headline "Modesty. Style. Confidence." (Playfair Display 48px white), CTA "Shop New Arrivals"
- Category carousel: 3 cards (Islamic Wear, Unisex, Women's Footwear) with icons, 300×200px, hover effects
- Best Sellers grid: 4 columns desktop, product cards with image (4:5 ratio), wishlist heart (top-right), title, price (Gold Sand), size chips, "New/Trending" badges
- WhatsApp banner: Emerald Green bg, white text "Order with Confidence — Chat Admin to Confirm Payment", WhatsApp icon with pulse animation
- New Arrivals section: Same grid as Best Sellers
- Footer: Deep Navy bg, 4 columns (About, Categories, Service, Contact), social icons

### 2. Category Page
- Breadcrumbs: Home > Category
- Filter sidebar (desktop left): Size, Color, Fabric, Price Range with checkboxes, "Clear Filters" button
- Product grid (right): Sort dropdown, 3-4 columns desktop, product cards, pagination
- Mobile: Filter button opens drawer modal

### 3. Product Detail Page
- Two columns desktop:
  - Left: Image gallery (600×750px main, thumbnail strip below, zoom on hover, fullscreen on click)
  - Right: Title (H1 Playfair 36px), Price (Gold Sand 28px bold), Stock badge, Size selector chips (selected: Emerald Green), Quantity selector, "Add to Cart" (primary), "Chat to Buy on WhatsApp" (secondary with icon), Description expandable, Accordion (Fabric & Care, Size Guide modal, Shipping), Share buttons
- "Complete the Look" horizontal scroll section
- Similar products grid (4 items)
- Mobile: Stacked layout, sticky "Add to Cart" bottom

### 4. Cart Page
- Two columns:
  - Left: Cart items (image 120×150px, name/size/price, quantity selector, remove button, subtotal, dividers), "Continue Shopping", empty state
  - Right: Summary card (sticky desktop, Soft White bg, border, 12px radius), Subtotal, Shipping, Total (Gold Sand bold), "Proceed to Checkout" button
- Mobile: Stacked, summary sticky bottom

### 5. Checkout Page
- Progress: Cart → Checkout → Confirmation
- Two columns:
  - Left: Form "Shipping Details" - Full Name, Phone (country code), Email, Address (textarea), City, State, Postal Code, Delivery Instructions. All inputs: 12px radius, `#EAEAEA` border, focus `#0F8A65` glow, error red border + message below, required asterisk
  - Right: Order summary (sticky), product list condensed, totals, "Confirm Order on WhatsApp" button (opens WhatsApp with formatted message)
- WhatsApp message format: "Hello Admin, I want to place an order:\n\n• [Product] – Size [Size] – ₦[Price] x [Qty]\n\nTotal: ₦[Total]\nName: [Name]\nAddress: [Address]\nPhone: [Phone]"

### 6. Orders Page
- Title "My Orders" (H1)
- Tabs: All, Pending, Processing, Shipped, Delivered
- Order cards: Order # & date, product thumbnails (horizontal scroll), status badge (color-coded with icons), total (Gold Sand), "View Details" button, "Track Order" link
- Order details modal: Full info, timeline, WhatsApp contact

### 7. Wishlist Page
- Title "My Wishlist" (H1)
- Product grid (4 columns desktop), cards with filled heart (Gold Sand), "Add to Cart", "Remove" option
- Empty state with "Browse Products" button

### 8. Quick View Modal
- Trigger: Product card click
- Dimmed backdrop, white modal (24px radius, 32px padding)
- Two columns: Image (400×500px), Info (title, price, size selector, "Add to Cart", "View Full Details" link)
- Close button (X) top-right
- Fade-in animation

### 9. Search Results
- Search bar (sticky), results count, filter sidebar, product grid, "No results" state

### 10. 404 Page
- Centered, "404" (Playfair 72px), "Page not found", "Return Home" button

## Additional Components

- **Size Guide Modal:** Table (S/M/L/XL measurements), images, instructions
- **Loading States:** Skeleton loaders, spinner (Emerald Green)
- **Toast Notifications:** Top-right, auto-dismiss 3s, success (Emerald Green) / error (red)
- **Image Zoom:** Magnifying glass hover effect, fullscreen modal click
- **Breadcrumbs:** Home > Category > Page (clickable links)
- **WhatsApp Float Button:** Fixed bottom-right, circular Emerald Green, pulse animation

## Technical Specs

- **Framework:** React + Vite + Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React or Heroicons
- **State:** Context API (Cart, User), localStorage persistence
- **Responsive:** Mobile-first, breakpoints 768px/1024px
- **Accessibility:** Semantic HTML, ARIA labels, keyboard nav, focus states (Emerald Green), WCAG AA contrast
- **Performance:** Lazy images, code splitting, WebP format
- **Structure:** 
  ```
  components/common/ (Button, Input, Modal, Spinner)
  components/layout/ (Header, Footer, Navbar)
  components/product/ (ProductCard, ProductGrid, ProductFilter, ProductDetails)
  components/cart/ (CartSummary, CartItem)
  components/checkout/ (WhatsappCheckout)
  ```

## Code Quality

- Functional components with hooks
- TypeScript or PropTypes
- PascalCase components, camelCase functions
- Tailwind classes only (no inline styles)
- Reusable modular components
- Error boundaries
- Clean, commented code

## Brand Aesthetic

Elegant, minimal, culturally respectful, warm, modern modesty. Smooth animations, soft shadows, gold accents, clean textures. No aggressive animations.

Generate all pages and components following this specification exactly. Ensure full responsiveness, accessibility, and brand consistency throughout.

