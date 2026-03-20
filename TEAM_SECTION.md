# Team Section Documentation

## Overview
The team section showcases 12 core team members with scroll-based highlighting and social media integration.

## Features

### Scroll-Based Highlighting
- **CEO Highlighted by Default**: The first member (CEO) is always highlighted when the section loads
- **Sequential Highlighting**: As you scroll, each team member becomes highlighted when they enter the viewport
- **Smooth Transitions**: 500ms transitions for all color and filter changes
- **Persistent State**: Highlighting persists once triggered (doesn't reset on scroll out)

### Visual States

#### Default State (Grayscale)
- Image: Grayscale filter (100%)
- Text: Muted colors (white/40-60)
- Badge: Gray background (white/10)
- Social Icons: Muted (white/40)
- No gradient overlay

#### Highlighted State (Color)
- Image: Full color (grayscale 0%)
- Text: Vibrant colors (orange for name, white/70 for bio)
- Badge: Orange background (#ee8d0b)
- Social Icons: Orange tint
- Gradient overlay visible

#### Hover State
- Always shows full color regardless of scroll position
- Lifts up 8px with spring animation
- All elements transition to highlighted colors

### Team Grid Layout
- **Mobile**: 1 column
- **Tablet**: 3 columns
- **Desktop**: 4 columns
- **12 Members Total**: Organized in a responsive grid

### Social Media Integration

Each team member can have:
- **Facebook**: Links to Facebook profile
- **LinkedIn**: Links to LinkedIn profile
- **Email**: Opens default email client

Icons are from Lucide React:
- `<Facebook />` - Facebook icon
- `<Linkedin />` - LinkedIn icon
- `<Mail />` - Email icon

### Color Coding

Each member has a unique gradient color:
1. CEO: Orange (`from-[#ee8d0b]/20`)
2. Secretary: Purple (`from-purple-500/20`)
3. CFO: Blue (`from-blue-500/20`)
4. CTO: Green (`from-green-500/20`)
5. Marketing: Pink (`from-pink-500/20`)
6. Events: Yellow (`from-yellow-500/20`)
7. Partnerships: Red (`from-red-500/20`)
8. Content: Indigo (`from-indigo-500/20`)
9. Community: Teal (`from-teal-500/20`)
10. Training: Cyan (`from-cyan-500/20`)
11. Design: Orange (`from-orange-500/20`)
12. Operations: Lime (`from-lime-500/20`)

## Customization

### Add/Edit Team Members

Edit the team array in `src/components/landing/LandingPage.tsx`:

```tsx
{
  name: "Member Name",
  role: "Position Title",
  image: "image-filename.png",
  bio: "Short bio description",
  color: "from-color-500/20 to-transparent",
  facebook: "https://facebook.com/profile",
  linkedin: "https://linkedin.com/in/profile",
  email: "email@example.com",
}
```

### Change Highlight Behavior

Modify the `useInView` settings in `TeamMember` component:

```tsx
const isInView = useInView(ref, { 
  once: false,        // Set to true to highlight only once
  margin: "-40%",     // Adjust trigger point (negative = later)
  amount: 0.5         // How much visible (0-1)
});
```

### Adjust Transition Speed

Change the duration values:

```tsx
// Faster
transition={{ duration: 0.3 }}

// Slower
transition={{ duration: 0.8 }}
```

### Change Default Highlighted Member

Modify the `isHighlighted` prop:

```tsx
<TeamMember 
  isHighlighted={i === 1} // Highlight second member instead
/>
```

### Remove Social Media Icons

Simply omit the social media properties:

```tsx
{
  name: "Member Name",
  role: "Position",
  image: "image.png",
  bio: "Bio",
  color: "gradient",
  // No facebook, linkedin, or email
}
```

### Change Grid Layout

Adjust the grid classes:

```tsx
// 3 columns on desktop
className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"

// 5 columns on desktop
className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-5"
```

## Technical Details

### Component Structure
```
TeamSection
├── SectionShell (header)
└── Grid Container
    └── TeamMember (x12)
        ├── Image Container
        │   ├── Grayscale Image
        │   ├── Gradient Overlay
        │   └── Badge Icon
        ├── Text Content
        │   ├── Name
        │   ├── Role
        │   └── Bio
        └── Social Icons
            ├── Facebook
            ├── LinkedIn
            └── Email
```

### Scroll Detection
- Uses Framer Motion's `useInView` hook
- Triggers when 50% of card is visible
- 40% margin offset for earlier triggering
- Non-persistent (once: false) for continuous detection

### Performance
- Lazy loading for images
- GPU-accelerated transforms
- Optimized grayscale filters
- Efficient re-renders with React refs

### Accessibility
- Proper ARIA labels for social links
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly
- High contrast ratios

## Animation Timeline

1. **Initial Load**: CEO appears highlighted
2. **Scroll Down**: Each member highlights as they enter viewport
3. **Hover**: Any member can be highlighted by hovering
4. **Scroll Up**: Previously highlighted members stay highlighted

## Best Practices

### Image Requirements
- **Size**: 512x512px minimum
- **Format**: PNG or JPG
- **Aspect Ratio**: 1:1 (square)
- **Quality**: High resolution for retina displays

### Bio Text
- **Length**: 50-80 characters recommended
- **Tone**: Professional but friendly
- **Focus**: Key responsibility or achievement

### Social Links
- Use full URLs for external links
- Test all links before deployment
- Use `mailto:` for email links
- Add `target="_blank"` for external links

## Troubleshooting

### Member not highlighting on scroll
- Check `useInView` margin and amount values
- Verify ref is properly attached
- Check browser console for errors

### Images not loading
- Verify image exists in `.figma/image/` folder
- Check filename matches exactly (case-sensitive)
- Ensure `asset()` function is working

### Social icons not appearing
- Verify social media properties are set
- Check icon imports from lucide-react
- Ensure conditional rendering logic is correct

### Grayscale not working
- Check CSS filter support in browser
- Verify transition classes are applied
- Test in different browsers

## Footer Social Media

The footer also includes social media icons:
- Facebook
- LinkedIn
- Email

These use the same Lucide React icons with:
- Hover animations (scale + rotate)
- Color transitions
- Spring physics
- Staggered entrance animations

## Files Modified
- `src/components/landing/LandingPage.tsx` - Team section with 12 members and social icons
- Added imports: `Facebook`, `Linkedin`, `Mail` from lucide-react
