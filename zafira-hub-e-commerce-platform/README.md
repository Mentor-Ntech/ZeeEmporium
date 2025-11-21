# Zee Emporium E-Commerce Platform

A premium Islamic and unisex fashion e-commerce platform built with Next.js, featuring responsive design, product management, shopping cart, and comprehensive user account features.

## Project Overview

Zee Emporium is a full-featured e-commerce platform showcasing modern, modest fashion with a focus on Islamic wear and unisex collection. The platform features an elegant design with:

- **Emerald Green** primary color (#0F8A65)
- **Deep Navy** secondary color (#0C1A2E)
- **Gold Sand** accent color (#D4A657)
- **Playfair Display** serif font for headings
- **Inter** sans-serif font for body text

## Features

### Core Functionality
- **Homepage** with hero section, featured products, and category showcase
- **Product Catalog** with filtering by category and price range
- **Product Details** page with multiple images, sizing, colors, and reviews
- **Shopping Cart** with quantity management and order summary
- **Checkout Flow** with shipping and payment information
- **Order Confirmation** with order tracking

### User Account
- **Profile Management** with personal information and address
- **Order History** with detailed order tracking and status
- **Wishlist** to save favorite items
- **Account Settings** for notifications and preferences

### Additional Pages
- **Category Pages** (Islamic Wear, Unisex, Footwear)
- **About Us** page with brand story and values
- **Contact Us** page with contact form and information
- **WhatsApp Integration** for customer support

## Responsive Design

The platform is fully responsive across all breakpoints:

- **Mobile** (<768px): Single column, hamburger navigation, full-width CTAs
- **Tablet** (768px-1024px): Two column layouts, simplified navigation
- **Desktop** (1024px+): Multi-column grids, fixed navigation

## Design System

### Color Palette
- Primary: Emerald Green (#0F8A65)
- Secondary: Deep Navy (#0C1A2E)
- Accent: Gold Sand (#D4A657)
- Neutrals: Off-white, light grey, dust grey

### Typography Hierarchy
- H1: 36px (Desktop) / 28px (Mobile)
- H2: 28px (Desktop) / 22px (Mobile)
- H3: 22px (Desktop) / 18px (Mobile)
- Body: 16px (Desktop) / 14px (Mobile)

### Shadows
- Subtle: Light shadows for cards and hover states
- Medium: Elevated components like modals and dropdowns
- Deep: Full-screen overlays and sticky headers

## Project Structure

\`\`\`
app/
├── page.tsx                 # Homepage
├── products/
│   ├── page.tsx            # Product listing with filters
│   └── [id]/
│       └── page.tsx        # Product detail page
├── categories/
│   └── [slug]/
│       └── page.tsx        # Category pages
├── cart/
│   └── page.tsx            # Shopping cart
├── checkout/
│   └── page.tsx            # Checkout flow
├── account/
│   ├── page.tsx            # User profile and account
│   └── orders/
│       └── [id]/
│           └── page.tsx    # Order details
├── order-confirmation/
│   └── page.tsx            # Order confirmation
├── contact/
│   └── page.tsx            # Contact page
├── about/
│   └── page.tsx            # About us page
└── layout.tsx              # Root layout with fonts

components/
├── layout/
│   ├── header.tsx          # Navigation header
│   └── footer.tsx          # Footer with links and WhatsApp
└── product/
    └── product-card.tsx    # Reusable product card

app/
└── globals.css             # Design tokens and base styles
\`\`\`

## Key Components

### Header
- Sticky navigation with logo
- Category links
- Search, wishlist, and cart icons
- Mobile hamburger menu

### Footer
- Brand information
- Navigation links
- Contact information
- WhatsApp floating button
- Newsletter signup

### Product Card
- Product image with hover effect
- Discount badge
- Wishlist heart button
- Price and original price display
- Add to cart button

## Installation & Deployment

### Local Development
\`\`\`bash
npm install
npm run dev
\`\`\`

### Deploy to Vercel
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect Next.js
3. Push to main branch to deploy

## Customization

### Update Brand Information
- Edit `app/page.tsx` for homepage content
- Update `components/layout/footer.tsx` for contact details
- Modify `components/layout/header.tsx` for navigation

### Add Products
- Update product arrays in page files
- Replace placeholder images with real product images
- Adjust pricing and descriptions as needed

### Modify Colors
- Edit CSS variables in `app/globals.css`
- Update the `@theme` section for Tailwind colors
- Search for hex color codes to customize

## Performance Optimization

- Images optimized with Next.js Image component
- CSS-in-JS for minimal bundle size
- Responsive design reduces mobile data usage
- Lazy loading for images and components

## Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast ratios meet WCAG AA standards
- Alt text for all images

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- [ ] Payment gateway integration (Stripe)
- [ ] User authentication and registration
- [ ] Real product database and inventory management
- [ ] Email notifications for orders
- [ ] Advanced analytics dashboard
- [ ] Multiple currency support
- [ ] Live chat support
- [ ] Product reviews and ratings
- [ ] Loyalty program
- [ ] Mobile app

## Support

For questions or issues, contact us at hello@zeeemporium.com or use WhatsApp at +1 (234) 567-890.

---

Built with ❤️ for modest fashion lovers worldwide.
