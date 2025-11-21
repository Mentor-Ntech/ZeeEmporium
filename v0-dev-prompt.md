# ZafiraHub - Complete v0.dev Generation Prompt
## Expert-Level Comprehensive Interface Specification

---

## PROJECT OVERVIEW
Generate a complete, production-ready e-commerce platform for **ZafiraHub** - an Islamic & Unisex Fashion marketplace with WhatsApp-powered manual checkout. This is a React + Tailwind CSS application using Vite, with Framer Motion for animations. The platform serves three main product categories: Islamic Wear, Unisex Clothing, and Women's Footwear.

---

## DESIGN SYSTEM (STRICT ADHERENCE REQUIRED)

### Color Palette
**Primary Colors:**
- Emerald Green: `#0F8A65` - Use for primary CTAs, brand highlights, active states, success indicators
- Deep Navy: `#0C1A2E` - Headers, navigation bar, text emphasis, borders
- Gold Sand: `#D4A657` - Price displays, premium badges, accents, hover states on secondary elements

**Neutral Colors:**
- Soft White: `#FAFAF9` - Primary background color
- Cool Grey: `#EAEAEA` - Borders, dividers, input borders
- Dust Grey: `#7D7D7D` - Secondary text, helper text, disabled states
- Black Pearl: `#1A1A1A` - Main body text, headings

**State Colors:**
- Success: `#16A34A` - Order confirmations, success messages
- Error: `#DC2626` - Form validation errors, error states
- Warning: `#FBBF24` - Low stock indicators, warnings

### Typography
**Font Families:**
- Display/Headers: `Playfair Display` (serif) - Google Fonts
- Body Text: `Inter` (sans-serif) - Google Fonts

**Type Scale:**
- Display XL: `48px` - Hero banner headlines only
- H1: `36px` - Page titles, major section headers
- H2: `28px` - Product section headers, category titles
- H3: `22px` - Card titles, sub-section headers
- Body L: `18px` - Product descriptions, important text
- Body M: `16px` - General body text, default size
- Caption: `14px` - Labels, helper text, metadata

**Font Weights:**
- Headers: 600-700 (semi-bold to bold)
- Body: 400 (regular), 500 (medium for emphasis)

### Spacing System (8pt Grid)
Use multiples of 8px: `4, 8, 12, 16, 20, 24, 32, 48, 64px`
- Card padding: `24px`
- Section spacing: `48px`
- Button padding: `12px vertical, 20px horizontal`
- Component gaps: `16px` or `24px`

### Component Specifications

**Primary Button:**
- Background: `#0F8A65` (Emerald Green)
- Text: White
- Border radius: `12px`
- Padding: `12px 20px`
- Font: Inter, 16px, medium weight
- Shadow: `0 2px 8px rgba(15, 138, 101, 0.15)`
- Hover: Darker green (`#0d7a5a`) + scale transform `scale(1.02)`
- Transition: `180ms ease-in-out`

**Secondary Button:**
- Background: Transparent
- Border: `1px solid #0C1A2E` (Deep Navy)
- Text: `#0C1A2E`
- Border radius: `12px`
- Hover: Background `#0C1A2E`, text white

**Icon Button:**
- Circular: `40px × 40px`
- Border radius: `50%`
- Used for: Wishlist heart, cart icon, share, zoom

**Product Cards:**
- Image: Full width, aspect ratio 4:5, rounded corners `12px`, soft shadow
- Wishlist icon: Top-right corner, `24px × 24px`, Gold Sand on hover
- Product title: H3 (22px), Black Pearl, 2-line truncate
- Price: Gold Sand (`#D4A657`), 18px, bold
- Size preview: Small chips showing available sizes
- Tags: "New", "Trending", "Low Stock" badges - Emerald Green or Warning color
- Hover effect: Subtle lift with shadow increase, scale `1.02`

**Form Inputs:**
- Border: `1px solid #EAEAEA`
- Border radius: `12px`
- Padding: `12px 16px`
- Focus: `2px solid #0F8A65` with soft glow
- Error state: Border `#DC2626`, error message below in red caption
- Placeholder: Dust Grey (`#7D7D7D`)

**Navigation Bar:**
- Fixed top position
- Background: `#0C1A2E` (Deep Navy)
- Height: `64px`
- Active page indicator: Gold Sand underline (`2px solid #D4A657`)
- Icons: Cart, Profile, WhatsApp - White, `24px × 24px`
- Logo: Left side, white text or logo image

**Modal/Quick View:**
- Background: White (`#FAFAF9`)
- Border radius: `24px`
- Backdrop: Dimmed overlay `rgba(26, 26, 26, 0.6)`
- Padding: `32px`
- Close button: Top-right, `32px × 32px`

### Animation Guidelines
- Use Framer Motion for all animations
- Transition duration: `180-250ms`
- Easing: `ease-in-out` or `ease-out`
- Hover effects: Subtle scale (`1.02`), shadow increase
- Page transitions: Fade-in (`opacity 0 → 1`) + slide-up (`translateY 10px → 0`)
- No aggressive or jarring animations
- Smooth, elegant motion that matches the brand's refined aesthetic

### Iconography
- Style: Rounded edges, minimal line weight (1.5-2px)
- Two-tone: Deep Navy + Gold Sand
- Size: `20px`, `24px`, `32px` variants
- Use Lucide React or Heroicons with custom styling

---

## COMPLETE INTERFACE REQUIREMENTS

### 1. HOMEPAGE (`/`)
**Layout Structure:**
- Fixed Navigation Bar (as specified above)
- Hero Section:
  - Full-width banner image (1920px × 600px, responsive)
  - Overlay gradient: Deep Navy with 40% opacity
  - Headline: "Modesty. Style. Confidence." in Playfair Display, 48px, white
  - CTA Button: "Shop New Arrivals" (Primary button style)
  - Centered content, vertical centering
  
- Category Carousel Section:
  - Section title: "Shop by Category" (H2, 28px)
  - Horizontal scrollable carousel (desktop) or grid (mobile)
  - Three main categories:
    1. Islamic Wear - Icon: Hijab/scarf icon, Emerald Green accent
    2. Unisex - Icon: Unisex symbol, Gold Sand accent
    3. Women's Footwear - Icon: Shoe icon, Deep Navy accent
  - Each category card: `300px × 200px`, image background, category name overlay
  - Hover: Scale effect + overlay darkens
  
- Best Sellers Grid:
  - Section title: "Best Sellers" (H2)
  - Grid layout: 4 columns desktop, 2 columns tablet, 1 column mobile
  - Product cards (as specified in design system)
  - "View All" link at section end
  
- WhatsApp Checkout Banner:
  - Full-width banner, Emerald Green background (`#0F8A65`)
  - Icon: WhatsApp icon (white, 32px)
  - Text: "Order with Confidence — Chat Admin to Confirm Payment"
  - White text, centered, padding `32px`
  - Subtle animation: Gentle pulse on WhatsApp icon
  
- New Arrivals Section:
  - Similar to Best Sellers grid
  - Section title: "New Arrivals"
  - Product cards with "New" badge
  
- Footer:
  - Deep Navy background
  - Columns: About, Categories, Customer Service, Contact
  - Social media icons
  - Copyright text in Dust Grey

**Responsive Breakpoints:**
- Mobile: `< 768px` - Single column, stacked sections
- Tablet: `768px - 1024px` - 2 columns for grids
- Desktop: `> 1024px` - 4 columns for grids, full layout

---

### 2. CATEGORY PAGE (`/category/:categoryName`)
**Features:**
- Breadcrumb navigation: Home > Category Name
- Category header with image banner and title
- Filter sidebar (left side, desktop):
  - Filter by: Size, Color, Fabric, Price Range
  - Filter chips with checkboxes
  - "Clear Filters" button
  - Collapsible sections
  
- Product grid (right side):
  - Sort dropdown: "Sort by: Price (Low to High)", "Price (High to Low)", "Newest", "Popular"
  - Grid: 3-4 columns desktop, 2 tablet, 1 mobile
  - Product cards (as specified)
  - Infinite scroll or pagination at bottom
  
- Mobile: Filters in a modal/drawer, triggered by "Filter" button

---

### 3. PRODUCT DETAIL PAGE (`/product/:productId`)
**Layout:**
- Breadcrumb: Home > Category > Product Name
- Two-column layout (desktop):
  
  **Left Column - Image Gallery:**
  - Main large image (600px × 750px)
  - Thumbnail strip below (4-6 thumbnails)
  - Zoom functionality on hover (magnifying glass effect)
  - Fullscreen image modal on click
  - Image navigation arrows
  
  **Right Column - Product Info:**
  - Product title: H1, Playfair Display, 36px
  - Price: Large, Gold Sand, 28px, bold
  - Stock status badge: "In Stock" (Emerald Green) or "Low Stock" (Warning) or "Out of Stock" (Error)
  - Size selector:
    - Chips showing available sizes (S, M, L, XL, etc.)
    - Selected size: Emerald Green background, white text
    - Unavailable sizes: Greyed out with strikethrough
  - Quantity selector: `-` `[input]` `+` buttons
  - Action buttons:
    - "Add to Cart" (Primary button, full width)
    - "Chat to Buy on WhatsApp" (Secondary button with WhatsApp icon, full width)
  - Product description: Expandable section, Body M text
  - Details accordion:
    - Fabric & Care
    - Size Guide (opens modal with size chart)
    - Shipping Information
  - Share buttons: WhatsApp, Facebook, Twitter icons
  
- "Complete the Look" section below:
  - Horizontal scroll of related/complementary products
  - Section title: "You May Also Like"
  
- Similar Products section:
  - Grid of 4 products
  - Same product card style

**Mobile Layout:**
- Stacked: Image gallery on top, info below
- Sticky "Add to Cart" button at bottom of screen

---

### 4. CART PAGE (`/cart`)
**Layout:**
- Page title: "Shopping Cart" (H1)
- Two-column layout (desktop):

  **Left Column - Cart Items:**
  - Each cart item card:
    - Product image thumbnail (120px × 150px)
    - Product name, size, price per unit
    - Quantity selector (same as product page)
    - Remove button (trash icon)
    - Subtotal for item
    - Divider line between items
  - "Continue Shopping" link at top
  - Empty cart state:
    - Illustration/icon
    - Message: "Your cart is empty"
    - "Browse Products" button
  
  **Right Column - Cart Summary:**
  - Sticky sidebar (desktop)
  - Summary card:
    - Background: Soft White, border, rounded `12px`
    - Subtotal: Item count and price
    - Shipping: "Calculated at checkout" or free shipping threshold
    - Total: Large, bold, Gold Sand
    - "Proceed to Checkout" button (Primary, full width)
    - "Continue Shopping" link

**Mobile:**
- Stacked layout
- Summary card at bottom, sticky

---

### 5. CHECKOUT PAGE (`/checkout`)
**Layout:**
- Progress indicator: Cart → Checkout → Confirmation (3 steps)
- Two-column layout:

  **Left Column - Customer Information Form:**
  - Section title: "Shipping Details"
  - Form fields (all with design system input styling):
    - Full Name (required)
    - Phone Number (required, with country code selector)
    - Email Address (required)
    - Delivery Address (required, textarea)
    - City (required)
    - State/Province (required)
    - Postal Code (optional)
    - Delivery Instructions (optional, textarea)
  - Form validation:
    - Real-time validation on blur
    - Error messages in red caption below each field
    - Required field indicator (*)
  
  **Right Column - Order Summary:**
  - Sticky card
  - Product list (condensed):
    - Image thumbnail, name, size, quantity, price
  - Order totals:
    - Subtotal
    - Shipping (if applicable)
    - Total (large, bold, Gold Sand)
  - "Confirm Order on WhatsApp" button:
    - Primary button style
    - WhatsApp icon included
    - Full width
    - On click: Opens WhatsApp with pre-filled message (see WhatsApp message format below)

**WhatsApp Message Format:**
```
Hello Admin, I want to place an order:

• [Product Name] – Size [Size] – ₦[Price] x [Quantity]
• [Product Name] – Size [Size] – ₦[Price] x [Quantity]

Total: ₦[Total Amount]
Name: [Customer Name]
Address: [Full Address]
Phone: [Phone Number]
```

**Mobile:**
- Stacked form
- Order summary at bottom, sticky

---

### 6. ORDERS PAGE (`/orders`)
**Layout:**
- Page title: "My Orders" (H1)
- Tabs or filter: "All Orders", "Pending", "Processing", "Shipped", "Delivered"
- Order cards list:
  - Each order card:
    - Order number and date (header)
    - Product thumbnails (horizontal scroll, 3-4 visible)
    - Order status badge:
      - Pending Confirmation: Warning color, icon
      - Payment Received: Info color, icon
      - Processing: Emerald Green, icon
      - Shipped: Deep Navy, icon
      - Delivered: Success green, checkmark icon
    - Total amount (Gold Sand, bold)
    - "View Details" button (Secondary)
    - "Track Order" link (if shipped)
  - Empty state: "No orders yet" with "Start Shopping" button

**Order Details Modal/Page:**
- Opens when "View Details" clicked
- Full order information:
  - Order number, date, status
  - Shipping address
  - Product list with images
  - Payment method
  - Timeline of order status updates
  - Admin contact (WhatsApp link)

---

### 7. WISHLIST PAGE (`/wishlist`)
**Layout:**
- Page title: "My Wishlist" (H1)
- Grid layout: Same as product grid (4 columns desktop)
- Product cards with:
  - Wishlist heart icon (filled, Gold Sand)
  - "Add to Cart" quick action button
  - "Remove from Wishlist" option
- Empty state: "Your wishlist is empty" with "Browse Products" button

---

### 8. PRODUCT QUICK VIEW MODAL
**Trigger:** Click on product card
**Content:**
- Modal overlay (dimmed backdrop)
- Modal content:
  - Left: Product image (large, 400px × 500px)
  - Right: Product info (condensed):
    - Title, price
    - Size selector (quick pick)
    - "Add to Cart" button
    - "View Full Details" link (navigates to product page)
  - Close button (X) top-right
- Smooth fade-in animation

---

### 9. SEARCH RESULTS PAGE (`/search?q=query`)
**Layout:**
- Search bar at top (sticky on scroll)
- Results count: "X results for '[query]'"
- Filter sidebar (same as category page)
- Product grid (same as category page)
- "No results" state with search suggestions

---

### 10. NOT FOUND PAGE (`/404`)
**Design:**
- Centered content
- Large "404" text (Playfair Display, 72px)
- Message: "Page not found"
- "Return Home" button (Primary)

---

## TECHNICAL REQUIREMENTS

### Component Architecture
- Use React functional components with hooks
- Implement proper state management (Context API for cart, user)
- All components should be reusable and modular
- Follow the folder structure:
  ```
  components/
    common/ (Button, Input, Modal, Spinner)
    layout/ (Header, Footer, Navbar)
    product/ (ProductCard, ProductGrid, ProductFilter, ProductDetails)
    cart/ (CartSummary, CartItem)
    checkout/ (WhatsappCheckout)
  ```

### State Management
- Cart Context: Manage cart items, quantities, totals
- User Context: Manage user authentication state, profile
- Local storage: Persist cart data

### Responsive Design
- Mobile-first approach
- Breakpoints: 768px (tablet), 1024px (desktop)
- Touch-friendly: Minimum 44px × 44px for interactive elements
- Horizontal scroll for carousels on mobile

### Performance
- Lazy load images (use `loading="lazy"`)
- Code splitting for routes
- Optimize images (WebP format preferred)
- Smooth scrolling, no janky animations

### Accessibility
- Semantic HTML (nav, main, section, article)
- ARIA labels for icons and buttons
- Keyboard navigation support
- Focus states clearly visible (Emerald Green outline)
- Alt text for all images
- Color contrast meets WCAG AA standards

### Integration Points
- WhatsApp link format: `https://wa.me/[phone]?text=[encoded message]`
- Phone number: Use environment variable or constant
- Product data: Assume JSON structure with: id, name, price, images[], sizes[], category, description, stock, tags[]

---

## ADDITIONAL FEATURES TO IMPLEMENT

1. **Size Guide Modal:**
   - Opens from product page
   - Size chart table (S, M, L, XL, etc. with measurements)
   - Measurement guide images
   - "How to Measure" instructions

2. **Loading States:**
   - Skeleton loaders for product cards
   - Spinner component (Emerald Green, centered)

3. **Toast Notifications:**
   - Success: "Added to cart" (Emerald Green)
   - Error: "Something went wrong" (Error red)
   - Position: Top-right, auto-dismiss after 3 seconds

4. **Image Zoom:**
   - On product detail page, hover over main image
   - Magnifying glass effect showing zoomed portion
   - Click to open fullscreen modal

5. **Breadcrumbs:**
   - On all pages except homepage
   - Format: Home > Category > [Current Page]
   - Links are clickable, current page is text only

6. **WhatsApp Floating Button:**
   - Fixed bottom-right corner (mobile and desktop)
   - Circular, Emerald Green, WhatsApp icon
   - Always visible, links to WhatsApp chat
   - Subtle pulse animation

---

## CODE QUALITY STANDARDS

- Use TypeScript if possible, or PropTypes for React
- Consistent naming: PascalCase for components, camelCase for functions/variables
- Comments for complex logic
- Clean, readable code structure
- No inline styles (use Tailwind classes)
- Extract repeated patterns into reusable components
- Error boundaries for graceful error handling

---

## FINAL NOTES

This prompt should generate a complete, production-ready interface that:
1. **Strictly adheres** to the design system (colors, typography, spacing)
2. **Implements all pages** listed above with full functionality
3. **Follows the project structure** and component organization
4. **Includes all interactive elements** (modals, filters, forms, animations)
5. **Is fully responsive** across all device sizes
6. **Maintains brand consistency** throughout (elegant, minimal, culturally respectful)
7. **Implements WhatsApp checkout** as a core feature
8. **Uses Framer Motion** for smooth, elegant animations
9. **Follows accessibility best practices**
10. **Is ready for integration** with backend APIs

Generate all components, pages, and layouts as specified. Ensure the code is clean, well-structured, and follows React best practices. The final output should be a complete, polished e-commerce interface that reflects the ZafiraHub brand identity and provides an exceptional user experience.

---

**END OF PROMPT**

