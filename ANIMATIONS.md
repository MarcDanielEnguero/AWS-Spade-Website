# Animation & UI Enhancement Guide

This project uses **Framer Motion** and **Tailwind CSS** for smooth, professional animations with an enhanced modern UI.

## What's Been Added

### 1. Framer Motion Animations

#### Hero Section
- Fade-in and slide-up animations for text content
- Staggered animations for stat cards with custom delays
- Hover effects on the hero image card with scale transform
- Playful rotation animation on the floating badge
- Smooth parallax-style animations

#### Navigation
- Slide-down animation for header on page load
- Staggered fade-in for navigation links with sequential delays
- Scale animation on logo hover with spring physics
- Smooth transitions between states

#### Section Animations
- Scroll-triggered animations using `useInView` hook
- Each section fades in when scrolled into viewport
- Staggered animations for section headers (kicker, title, subtitle)
- Content animates with delay after headers

#### Team Section (New!)
- Large profile cards with image hover zoom
- Gradient overlays that appear on hover
- Floating badge icons with spring animations
- Color-coded gradients per team member
- Call-to-action card with rotating icon

#### Programs Section (Enhanced)
- Color-coded gradient overlays per program
- Icon rotation on hover (360° spin)
- Animated divider lines that grow on scroll
- Button color transitions on card hover
- Staggered card entrance animations

#### Events Section (Enhanced)
- Horizontal scrolling gallery with hover effects
- Cards tilt slightly on hover (alternating directions)
- Badge overlay with backdrop blur
- Image zoom and gradient overlays

#### Interactive Elements
- **Buttons**: Scale up on hover (1.05x), scale down on click (0.95x)
- **Cards**: Lift up (translateY -4px to -8px) on hover
- **Stats**: Scale and lift animation on hover with spring physics
- **Social Icons**: Scale, rotate, and color change on hover
- **Images**: Zoom effect on hover within containers

#### Background
- Animated gradient blobs with pulsing scale and opacity
- Three separate blobs with different animation timings
- Creates a dynamic, living background effect
- Smooth easing for organic movement

#### Footer (Enhanced)
- Animated entrance on scroll
- Staggered content reveal
- Interactive social media icons with spring animations
- Newsletter signup with animated button
- Gradient background blobs
- Smooth link hover effects

### 2. Tailwind Custom Animations

Added to `tailwind.config.js`:
- `fade-in`: Simple fade in effect (0.6s)
- `slide-up`: Slide up with fade (0.6s)
- `slide-down`: Slide down with fade (0.6s)
- `slide-left`: Slide from right with fade (0.6s)
- `slide-right`: Slide from left with fade (0.6s)
- `scale-in`: Scale up with fade (0.5s)
- `float`: Continuous floating animation (3s infinite)
- `pulse-glow`: Pulsing opacity effect (2s infinite)

### 3. UI Enhancements

#### Visual Improvements
- Larger, more prominent team member cards
- Color-coded gradients for different sections
- Enhanced spacing and padding throughout
- Better visual hierarchy with icon badges
- Improved card shadows and depth
- Gradient overlays on hover states
- Better typography sizing and contrast

#### Interactive Feedback
- All clickable elements have hover states
- Spring physics for natural movement
- Smooth color transitions
- Scale feedback on interactions
- Visual depth with layered effects

#### Layout Improvements
- Better responsive grid layouts
- Improved card aspect ratios
- Enhanced image presentations
- Better content alignment
- Optimized spacing system

### 4. Animation Utilities

Created `src/lib/animations.ts` with reusable animation variants:
- `fadeInUp`, `fadeInDown`, `fadeInLeft`, `fadeInRight`
- `scaleIn`
- `staggerContainer` for sequential animations
- `cardHover`, `buttonHover`, `buttonTap` for consistent interactions

## How to Use

### Using Framer Motion

```tsx
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>
```

### Scroll-Triggered Animations

```tsx
import { motion, useInView } from "framer-motion";

const ref = useRef(null);
const isInView = useInView(ref, { once: true, margin: "-100px" });

<motion.div
  ref={ref}
  initial={{ opacity: 0 }}
  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
>
  Content
</motion.div>
```

### Using Tailwind Animations

```tsx
<div className="animate-fade-in">
  Content
</div>
```

### Using Animation Variants

```tsx
import { fadeInUp, staggerContainer } from "@/lib/animations";

<motion.div variants={staggerContainer} initial="hidden" animate="visible">
  <motion.div variants={fadeInUp}>Item 1</motion.div>
  <motion.div variants={fadeInUp}>Item 2</motion.div>
</motion.div>
```

### Hover Effects

```tsx
<motion.div
  whileHover={{ scale: 1.05, y: -4 }}
  transition={{ type: "spring", stiffness: 300 }}
>
  Hover me
</motion.div>
```

## Performance Tips

- Animations use `will-change` CSS property automatically via Framer Motion
- Scroll animations use `useInView` with `once: true` to prevent re-triggering
- Hardware-accelerated transforms (translateX, translateY, scale, opacity)
- Reduced motion is respected automatically by Framer Motion
- Images use lazy loading for better performance
- Animations are optimized for 60fps

## Customization

### Adjust Animation Timing

```tsx
<motion.div
  animate={{ opacity: 1 }}
  transition={{
    duration: 0.8,  // Slower
    ease: "easeOut",
    delay: 0.2
  }}
>
```

### Add New Tailwind Animations

Edit `tailwind.config.js`:

```js
animation: {
  "my-animation": "myKeyframe 1s ease-in-out",
},
keyframes: {
  myKeyframe: {
    "0%": { /* styles */ },
    "100%": { /* styles */ },
  },
}
```

### Spring Physics

For more natural movement:

```tsx
<motion.div
  whileHover={{ scale: 1.1 }}
  transition={{
    type: "spring",
    stiffness: 300,  // Higher = snappier
    damping: 20      // Higher = less bouncy
  }}
>
```

## Key Features

- **Smooth Scrolling**: All anchor links scroll smoothly
- **Responsive**: Animations adapt to screen size
- **Accessible**: Respects prefers-reduced-motion
- **Performant**: GPU-accelerated transforms
- **Consistent**: Reusable animation patterns
- **Modern**: Latest Framer Motion features
