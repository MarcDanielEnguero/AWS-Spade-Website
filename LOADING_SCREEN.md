# Loading Screen Documentation

## Overview
A beautiful, animated loading screen that appears when users first visit the AWS Learning Club landing page.

## Features

### Visual Elements
1. **AWS Logo**: The actual club logo with animated effects
2. **Animated Background**: Pulsing gradient blobs for depth
3. **Loading Bar**: Smooth animated progress indicator
4. **Text Elements**: Club name and tagline with fade effects

### Animations

#### Logo Animation
- **Entry**: Scales from 0 to 1 with a 180° rotation
- **Glow Effect**: Rotating gradient glow around the logo
- **Pulse**: Subtle scale animation (1 to 1.05)
- **Shadow**: Pulsing box shadow for depth

#### Background
- **Primary Blob**: Orange gradient blob (3s cycle)
- **Secondary Blob**: White gradient blob (4s cycle, delayed)
- Both blobs pulse in scale and opacity

#### Loading Bar
- **Shimmer Effect**: Gradient bar moves left to right
- **Glow**: Orange shadow effect
- **Container**: Rounded with subtle ring border

#### Text
- **Title**: Fades in with pulsing opacity
- **Subtitle**: Delayed fade-in
- **Loading Text**: Animated ellipsis

### Timing
- **Display Duration**: 2.5 seconds
- **Exit Animation**: 0.5 second fade out
- **Content Reveal**: Synchronized with loading screen exit

## Customization

### Change Loading Duration

Edit `src/components/LoadingScreen.tsx`:

```tsx
const timer = setTimeout(() => {
  setIsLoading(false);
}, 2500); // Change this value (in milliseconds)
```

Also update in `src/components/landing/LandingPage.tsx`:

```tsx
const timer = setTimeout(() => {
  setShowContent(true);
}, 2500); // Match the loading screen duration
```

### Change Colors

Replace `#ee8d0b` (orange) with your brand color:

```tsx
// Background blob
className="... bg-[#YOUR_COLOR]/30 ..."

// Logo ring
className="... ring-[#YOUR_COLOR]/40"

// Loading bar
className="... via-[#YOUR_COLOR] ..."

// Text
className="... text-[#YOUR_COLOR]"
```

### Change Logo

Replace the logo image in `src/components/LoadingScreen.tsx`:

```tsx
src={asset("your-logo-filename.png")}
```

### Adjust Animation Speed

Modify the `transition` duration values:

```tsx
// Faster
transition={{ duration: 1.5, ... }}

// Slower
transition={{ duration: 4, ... }}
```

### Disable Loading Screen

To remove the loading screen entirely:

1. Remove `<LoadingScreen />` from `LandingPage.tsx`
2. Remove the `showContent` state and useEffect
3. Change back to regular `<div>` instead of `<motion.div>`

## Technical Details

### Component Structure
```
LoadingScreen
├── Background Layer (animated blobs)
├── Content Layer
│   ├── Logo Container
│   │   ├── Rotating Glow
│   │   └── Logo Image
│   ├── Text Section
│   │   ├── Title
│   │   └── Subtitle
│   ├── Loading Bar
│   └── Loading Text
```

### Animation Library
- Uses **Framer Motion** for all animations
- `AnimatePresence` for smooth exit
- Spring physics for natural movement

### Performance
- Fixed positioning with high z-index (9999)
- GPU-accelerated transforms
- Optimized blur effects
- Automatic cleanup on unmount

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Graceful degradation for older browsers
- Respects `prefers-reduced-motion`

## Integration

The loading screen is automatically integrated into the landing page:

1. **LoadingScreen Component**: Displays for 2.5 seconds
2. **Content Fade**: Main content fades in as loading screen exits
3. **Synchronized Timing**: Both components use matching durations

## Accessibility

- Semantic HTML structure
- No keyboard traps
- Respects motion preferences
- Appropriate z-index layering
- Screen reader friendly

## Tips

### For Faster Sites
Reduce the loading duration to 1.5-2 seconds:
```tsx
setTimeout(() => setIsLoading(false), 1500);
```

### For Slower Connections
Increase duration or tie to actual loading events:
```tsx
React.useEffect(() => {
  // Wait for images to load
  window.addEventListener('load', () => {
    setIsLoading(false);
  });
}, []);
```

### Add Progress Tracking
Replace the infinite shimmer with actual progress:
```tsx
const [progress, setProgress] = React.useState(0);

// Update progress based on actual loading
<motion.div
  style={{ width: `${progress}%` }}
  className="h-full bg-[#ee8d0b]"
/>
```

## Troubleshooting

### Loading screen doesn't disappear
- Check that both timers match (LoadingScreen and LandingPage)
- Verify no JavaScript errors in console
- Ensure Framer Motion is installed

### Animations are choppy
- Check browser performance
- Reduce blur values
- Simplify animations
- Use `will-change` CSS property

### Logo doesn't load
- Verify image path is correct
- Check that image exists in `.figma/image/` folder
- Ensure `asset()` function is working

## Files Modified
- `src/components/LoadingScreen.tsx` - New loading screen component
- `src/components/landing/LandingPage.tsx` - Integration and content reveal
- `src/index.css` - Smooth scroll behavior (already present)
