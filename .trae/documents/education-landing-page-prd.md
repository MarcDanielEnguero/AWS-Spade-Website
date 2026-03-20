<img src="../../.figma/image/screenshot_3_122.png" style="max-width:100%;border-radius:12px;" />

## 1. Product Overview
A single-page, dark-themed education landing page that showcases an online learning brand, highlights courses, and drives visitors to take action.
Designed to match the provided screenshot’s layout, sections, and content hierarchy for a polished marketing experience.

## 2. Core Features

### 2.1 Feature Module
This landing page consists of the following essential sections:
1. **Header / Navigation**: logo, top navigation links, primary CTA button.
2. **Hero Section**: main headline, supporting copy, primary + secondary CTAs, hero illustration.
3. **Stats Strip**: key metrics (e.g., students, courses, experience) in a compact row.
4. **Trusted By Logos**: partner/brand logos row.
5. **Features / Categories Cards**: 3–4 highlight cards explaining value or categories.
6. **Course Highlights**: course card grid with key metadata and CTA.
7. **Why Choose Us**: side-by-side image + bullet/value list.
8. **Testimonials**: student feedback cards.
9. **Newsletter / Lead Capture**: email input + submit button (UI-only by default).
10. **Footer**: site links, contact/social, copyright.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|---|---|---|
| Landing Page | Header / Nav | Show brand logo; display section links; provide primary CTA; on click, smoothly scroll to target section anchors. |
| Landing Page | Hero | Present main value proposition; show supporting text; provide primary CTA (scroll to Courses/Newsletter) and secondary CTA (scroll to Why/Testimonials); render hero image. |
| Landing Page | Stats | Display 3 key metrics; keep values and labels readable and aligned; animate counts optionally (non-blocking). |
| Landing Page | Trusted By | Display a row/grid of partner logos; ensure consistent sizing and contrast on dark background. |
| Landing Page | Feature/Categories Cards | Present 3–4 cards with icon, title, short description; support hover state; maintain equal card height. |
| Landing Page | Course Highlights | Render a grid of course cards with title, short description, rating/level/duration tags, and a “View/Enroll” CTA that scrolls to Newsletter/Contact section. |
| Landing Page | Why Choose Us | Show supporting image and a short list of differentiators; include a small CTA linking back to Courses. |
| Landing Page | Testimonials | Show 2–4 testimonial cards with quote, name, role; include pagination dots/arrows if needed (optional UI). |
| Landing Page | Newsletter | Provide email input with basic validation (required + email format); on submit, show success state (UI-only) and prevent page reload. |
| Landing Page | Footer | Provide grouped links (e.g., Product, Company, Support); show social icons; include small-print copyright. |

## 3. Core Process
Visitor flow:
1. You land on the page and see the hero message and CTAs.
2. You use the header navigation to jump to sections (smooth scroll).
3. You skim trust signals (stats + logos), then review value cards.
4. You browse featured course cards and click a CTA.
5. You enter your email in the newsletter/lead capture section and submit.

```mermaid
graph TD
  A["Landing Page (Top)"] --> B["Hero Section"]
  B --> C["Stats Strip"]
  C --> D["Trusted By Logos"]
  D --> E["Features/Categories Cards"]
  E --> F["Course Highlights"]
  F --> G["Why Choose Us"]
  G --> H["Testimonials"]
  H --> I["Newsletter / Lead Capture"]
  I --> J["Footer"]
  A --> F
  A --> I
```