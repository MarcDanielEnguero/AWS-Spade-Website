<img src="../../.figma/image/screenshot_3_122.png" style="max-width:100%;border-radius:12px;" />

# Page Design Spec — Dark Education Landing (Desktop-first)

## Global Styles
- Color tokens (dark theme)
  - Background: near-black navy (e.g., #0B0F17)
  - Surface/Card: slightly lighter (e.g., #111827)
  - Border/Divider: subtle (e.g., rgba(255,255,255,0.08))
  - Primary accent: purple/violet gradient accents (CTA/button)
  - Text primary: white (e.g., rgba(255,255,255,0.92))
  - Text secondary: muted gray (e.g., rgba(255,255,255,0.68))
- Typography
  - H1: 48–56px, 700–800 weight, tight line-height
  - H2: 28–36px, 700 weight
  - Body: 16–18px, 400–500 weight
- Buttons
  - Primary: filled accent; hover = slightly brighter + subtle shadow
  - Secondary: outline/ghost; hover = tinted surface
- Links
  - Default: muted; hover = primary accent
- Spacing
  - Section padding: 72–96px vertical on desktop
  - Container: max-width 1200px, 24px side padding

## Layout (responsive rules)
- Primary system: CSS Grid + Flexbox hybrid.
- Desktop (≥1024px): two-column hero grid; 3–4 column card grids.
- Tablet (<1024px): hero stacks (text then image); grids reduce to 2 columns.
- Mobile (<640px): single column; nav collapses; buttons full-width where needed.
- All sections align to the same centered container; background remains full-bleed.

## Meta Information (page-level)
- Title: “Education Landing — Learn Smarter”
- Description: “Dark-themed education landing page highlighting courses, outcomes, and student stories.”
- Open Graph
  - og:title: same as title
  - og:description: same as description
  - og:type: website
  - og:image: hero/preview image asset

---

## Page: Landing Page (/)

### 1) Header / Navigation (sticky optional)
- Structure
  - Left: Logo (wordmark)
  - Center: Nav links (anchor links): Home, Courses, Blog/About/Contact (as in design)
  - Right: Primary CTA button (e.g., “Get Started”)
- Layout
  - Flex row; vertically centered; height ~72px
  - Optional subtle bottom border or blur backdrop on scroll
- Interactions
  - Anchor link smooth-scroll; active section can highlight (optional)

### 2) Hero Section
- Structure (2-column grid)
  - Left column
    - H1 headline (largest text)
    - Supporting paragraph
    - CTA row: Primary button + Secondary button
    - Small helper text (optional, muted)
  - Right column
    - Hero illustration/image in a rounded container
- Visual
  - Background stays dark; use soft gradients behind image or CTA for depth
  - Buttons have clear hierarchy

### 3) Stats Strip
- Structure
  - 3 stat blocks in a row (number + label)
- Layout
  - Evenly distributed; separators/dividers optional
- Visual
  - Large numerals; muted labels

### 4) Trusted By Logos
- Structure
  - Section title (small)
  - Logo row/grid with consistent height
- Layout
  - Horizontal row with wrap; centered
- Visual
  - Logos in monochrome/muted to match dark theme

### 5) Features / Categories Cards
- Structure
  - Section header: title + short description
  - Card grid: 3 cards (desktop)
  - Each card: icon badge, title, 1–2 lines copy
- Layout
  - CSS Grid; equal height cards
- Interactions
  - Hover: lift + border highlight; cursor pointer

### 6) Course Highlights
- Structure
  - Header row: section title + optional “View all” link
  - Course card grid (3 columns on desktop)
  - Each course card
    - Thumbnail/illustration area
    - Course title
    - Short description
    - Tag row (e.g., level/duration/rating)
    - CTA button
- Interactions
  - CTA scrolls to Newsletter/Lead Capture

### 7) Why Choose Us (image + list)
- Structure
  - Two-column: image left, content right
  - Content: title, paragraph, bullet list, small CTA
- Layout
  - Grid with generous gap; image maintains aspect ratio

### 8) Testimonials
- Structure
  - Section header
  - Testimonial cards (2–3 visible on desktop)
  - Each: quote, name, role/avatar
- Interactions
  - Optional carousel controls; ensure keyboard focus states

### 9) Newsletter / Lead Capture
- Structure
  - Title + short copy
  - Email input + submit button (inline on desktop)
  - Success/error helper text below
- Validation states
  - Default: subtle border
  - Error: red border + message
  - Success: green accent + confirmation copy

### 10) Footer
- Structure
  - 3–4 columns of links
  - Brand blurb + social icons
  - Bottom row: copyright
- Visual
  - Slightly darker surface or top border for separation
