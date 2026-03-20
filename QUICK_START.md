# Quick Start Guide

## Running the Project

```bash
# Install dependencies (if not already done)
npm install

# Start development server
npm run dev
```

Then open your browser to the URL shown (usually `http://localhost:5173`)

## What You'll See

### 1. Hero Section
- Animated text that fades in sequentially
- Three stat cards that slide up
- Hero image with hover effect
- Floating badge that rotates on hover

### 2. About Section (Mission & Vision)
- Two large cards with icons
- Smooth fade-in on scroll
- Gradient backgrounds on hover

### 3. Team Section ⭐ NEW
- Three leadership profile cards
- Large photos with zoom on hover
- Color-coded gradients per member
- Call-to-action card at bottom

### 4. Origin Story
- University information card
- Campus image showcase

### 5. Programs Section
- Four program cards with unique colors:
  - Blue: Software/Web Dev
  - Purple: Data Analytics
  - Green: AI/ML
  - Orange: Solutions Architect
- Icons rotate on hover
- Buttons change color on card hover

### 6. Events Section
- Horizontal scrolling gallery
- Cards tilt on hover
- Project showcase grid

### 7. Resources Section
- What's Next card
- Journey highlights
- Upcoming events calendar

### 8. Get Involved Section
- Donation card with QR code
- Member signup options
- ACE volunteer signup

### 9. Contact Section
- Contact form
- Location map
- Google Maps link

### 10. FAQs Section
- Expandable question cards
- Smooth animations

### 11. Footer ⭐ ENHANCED
- Three-column layout
- Newsletter signup
- Social media links with animations
- Animated entrance on scroll

## Interactive Elements to Try

### Hover Effects
- **Buttons**: Scale up slightly
- **Cards**: Lift up with shadow
- **Images**: Zoom in containers
- **Icons**: Rotate and scale
- **Social Icons**: Rotate and change color

### Click Effects
- **Buttons**: Scale down feedback
- **Links**: Smooth scroll to sections
- **Details**: Expand/collapse FAQs

### Scroll Effects
- **Sections**: Fade in when visible
- **Background**: Animated gradient blobs
- **Content**: Staggered reveals

## Navigation

Click any navigation link to smoothly scroll to that section:
- Home
- About
- Team ⭐ NEW
- Programs
- Events
- Get Involved
- Contact

## Customization Tips

### Change Colors
Edit the primary color in components:
- Current: `#ee8d0b` (orange)
- Find and replace with your brand color

### Adjust Animation Speed
In components, change `duration` values:
```tsx
transition={{ duration: 0.6 }} // Make it 0.3 for faster, 1.0 for slower
```

### Modify Team Members
Edit the team array in `LandingPage.tsx`:
```tsx
{
  name: "Your Name",
  role: "Your Role",
  image: "your-image.png",
  bio: "Your bio",
  color: "from-blue-500/20 to-transparent",
}
```

### Add More Programs
Add to the programs array:
```tsx
{
  title: "Your Program",
  desc: "Description",
  image: "icon.png",
  gradient: "from-color-500/20 to-transparent",
  iconBg: "bg-color-500/15",
  iconRing: "ring-color-500/25",
}
```

## Performance

The site is optimized for:
- Fast loading with lazy images
- Smooth 60fps animations
- Responsive on all devices
- Accessible keyboard navigation

## Browser Support

Works best on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Troubleshooting

### Animations not working?
- Check browser console for errors
- Ensure Framer Motion is installed: `npm install framer-motion`

### Images not loading?
- Check that images exist in `.figma/image/` folder
- Verify image filenames match exactly

### Styles not applying?
- Run `npm run dev` to restart dev server
- Clear browser cache

## Next Steps

1. Replace placeholder content with your actual data
2. Update team member information
3. Add real event photos
4. Customize colors to match your brand
5. Update social media links
6. Add real form submission logic
7. Deploy to your hosting platform

## Need Help?

Check these files for reference:
- `ANIMATIONS.md` - Animation documentation
- `UI_IMPROVEMENTS.md` - List of all improvements
- `src/lib/animations.ts` - Reusable animation patterns

Enjoy your enhanced landing page! 🚀
