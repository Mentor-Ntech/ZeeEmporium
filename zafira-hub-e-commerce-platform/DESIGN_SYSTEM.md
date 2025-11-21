# Zee Emporium Design System Documentation

## Global Guidelines

### Iconography Standards

**Icon Library & Usage:**
- Primary Source: Emoji for now (future: Lucide React)
- Icon Sizes: 16px (labels), 20px (buttons), 24px (navigation), 32px (hero), 48px (empty states)
- Color Rules:
  - Primary Actions: Emerald Green (#0F8A65)
  - Navigation/Headers: Deep Navy (#0C1A2E)
  - Disabled States: Cool Grey (#EAEAEA)
  - Success: #16A34A | Error: #DC2626 | Warning: #FBBF24

### Gradient Rules

- **Avoid** gradients for primary elements; use solid colors
- **Permitted Uses:**
  - Hero section overlay: Navy to transparent (70% opacity)
  - Hover effects: Subtle 5-10% lightening/darkening
  - Loading spinners: Emerald to lighter emerald
- **Never Mix:** Opposing temperature gradients
- **Animation:** Gradients animate on hover (180ms ease-in-out)

### Shadow System

| Elevation | Use Case | CSS Value |
|-----------|----------|-----------|
| Subtle | Cards, hover | 0 1px 3px rgba(0,0,0,0.08) |
| Medium | Modals, dropdowns | 0 4px 12px rgba(0,0,0,0.12) |
| Deep | Overlays, sticky | 0 8px 24px rgba(0,0,0,0.16) |
| Focus | Focus states | 0 0 0 3px rgba(15,138,101,0.2) |

### Empty & Error States

**Empty States:**
- 64px icon in Cool Grey (#EAEAEA)
- Playfair Display 22px headline
- Inter 16px description
- Primary button for action

**Error States:**
- Red (#DC2626) 2px border
- Error message 12px below input
- Red (!) icon inside input (right)

**Loading States:**
- Skeleton loaders with Cool Grey pulse
- 24px Emerald spinner, 1.5s rotation

### Cross-Screen Consistency

**Desktop (1024px+)**
- Max-width 1400px container
- Fixed top navigation (64px)
- 4-column product grid
- Playfair 36px+ headings

**Tablet (768px-1023px)**
- 24px padding, 100% width
- Hamburger menu with overlay
- 3-column product grid
- Playfair 28px headings

**Mobile (<768px)**
- 16px padding, 100% width
- Hamburger menu sliding
- 2-column product grid
- Playfair 22px headings
- Full-width CTA buttons

## Implementation Checklist

### Pre-Development ✓
- [x] All design tokens exported
- [x] Color palette verified (contrast ratios)
- [x] Typography tested at all breakpoints
- [x] Font families configured

### Component Development
- [x] Reusable components built
- [x] Page templates created
- [x] Animations integrated
- [x] Form validation implemented
- [x] Empty states added
- [x] Loading states created
- [x] Toast notifications setup

### Quality Assurance
- [ ] Responsive design tested (320px, 768px, 1024px+)
- [ ] All navigation working
- [ ] Form submissions tested
- [ ] Accessibility audit (keyboard, screen readers)
- [ ] Lighthouse score 90+
- [ ] Cross-browser testing
- [ ] Dark mode testing (if applicable)

### Asset Requirements
- [x] Logo (256×256px PNG + SVG)
- [x] Product images (4:5 ratio, 600×750px+)
- [x] Hero images (1920×600px)
- [x] Category banners (1200×300px)
- [x] 404 illustration (500×400px)
- [x] Empty state illustrations (256×256px)

## Color Usage Rules

**Primary Actions:**
- Background: Emerald Green (#0F8A65)
- Text: White
- Hover: Lighter emerald

**Navigation & Headers:**
- Background: Deep Navy (#0C1A2E)
- Text: White/Light text
- Accent: Gold Sand (#D4A657)

**Prices & Highlights:**
- Color: Gold Sand (#D4A657)
- Text: Dark Navy (#0C1A2E)

**Status Indicators:**
- Success: #16A34A (green)
- Error: #DC2626 (red)
- Warning: #FBBF24 (yellow)
- Info: #0EA5E9 (blue)

## Typography Tokens

### Font Families
- Serif: Playfair Display (headings)
- Sans: Inter (body, UI)

### Font Sizes
- H1: 36px desktop / 28px mobile
- H2: 28px desktop / 22px mobile
- H3: 22px desktop / 18px mobile
- Body Large: 18px / 16px
- Body: 16px / 14px
- Small: 14px / 12px
- Label: 12px / 11px

### Font Weights
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700

### Line Heights
- Tight (headings): 1.2
- Normal (body): 1.4
- Relaxed (large blocks): 1.6

### Letter Spacing
- Normal: 0
- Wide (headings): 0.5px
- Wider (badges): 1px
