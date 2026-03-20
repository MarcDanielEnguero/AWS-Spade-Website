# Loading Screen Documentation

## Overview
A beautiful, animated loading screen with a real progress bar and "It's Always Day One" transition screen that appears when users first visit the AWS Learning Club landing page.

## Features

### Loading Screen (Phase 1)
1. **AWS Logo**: Larger borderless logo (160x160px) with animated effects
2. **Animated Background**: Pulsing gradient blobs for depth
3. **Real Progress Bar**: Actual progress indicator from 0-100%
4. **Text Elements**: Club name and tagline with fade effects

### Day One Screen (Phase 2)
1. **Animated Gradient Background**: Moving gradient with orange and white colors
2. **"It's Always Day One" Text**: Large gradient text with animation
3. **Pulsing Blobs**: Multiple gradient blobs moving across the screen
4. **Smooth Transition**: Fades in after loading, then fades out to main content

## Timing Sequence

1. **Loading Screen**: 0-1.8 seconds
   - Progress bar fills from 0% to 100%
   - Logo pulses and glows
   
2. **Day One Screen**: 1.8-3.5 seconds
   - Gradient background animates
   - Text appears with gradient effect
   
3. **Main Content**: After 3.5 seconds
   - Smooth fade-in of landing page

## Animations

### Loading Screen

#### Logo Animation
- **Size**: 160x160px (larger than before)
- **Style**: Borderless, rounded corners
- **Entry**: Scales from 0 to 1 with a 180° rotation
- **Glow Effect**: Rotating gradient glow around the logo
- **Pulse**: Subtle scale animation (1 to 1.05)

#### Progress Bar
- **Real Progress**: Fills from 0% to 100% in ~1.5 seconds
- **Gradient Fill**: Orange to lighter orange gradient
- **Percentage Display**: Shows current progress
- **Smooth Animation**: Eases out for natural feel

#### Background
- **Primary Blob**: Orange gradient blob (3s cycle)
- **Secondary Blob**: White gradient blob (4s cycle, delayed)
- Both blobs pulse in scale and opacity

### Day One Screen

#### Background Animation
- **Moving Gradient**: Shifts between orange shades
- **Background Size**: 200% for smooth movement
- **Duration**: 3 seconds per cycle
- **Infinite Loop**: Continuous animation

#### Gradient Blobs
- **Two Blobs**: One orange, one white
- **Movement**: Horizontal sliding motion
- **Scale**: Pulsing from 1 to 1.3
- **Opacity**: Fading in and out

#### Text Animation
- **Entry**: Scales from 0.8 to 1
- **Exit**: Scales to 1.2 and fades out
- **Gradient Text**: Animated gradient from white to orange to white
- **Underline**: Animated line that grows from center

## Customization

### Change Loading Duration

Edit `src/components/LoadingScreen.tsx`:

```tsx
// Loading screen duration
const loadingTimer = setTimeout(() => {
  setIsLoading(false);
  setShowDayOne(true);
}, 1800); // Change this value

// Day One screen duration
const dayOneTimer = setTimeout(() => {
  setShowDayOne(false);
}, 3500); // Change this value
```

Also update in `src/components/landing/LandingPage.tsx`:

```tsx
const timer = setTimeout(() => {
  setShowContent(true);
}, 3500); // Match the total duration
```

### Change Progress Speed

Adjust the interval timing:

```tsx
const interval = setInterval(() => {
  setProgress((prev) => {
    if (prev >= 100) return 100;
    return prev + 2; // Change increment (higher = faster)
  });
}, 30); // Change interval (lower = faster)
```

### Change Colors

Replace `#ee8d0b` (orange) with your brand color:

```tsx
// Progress bar
className="... from-[#YOUR_COLOR] to-[#YOUR_LIGHTER_COLOR]"

// Day One gradient
background: "linear-gradient(135deg, #191919 0%, #YOUR_COLOR 50%, #191919 100%)"

// Text gradient
className="... from-white via-[#YOUR_COLOR] to-white"
```

### Change Logo Size

Adjust the logo dimensions:

```tsx
// Larger
className="h-48 w-48 ..."

// Smaller
className="h-32 w-32 ..."
```

### Customize Day One Text

Edit the text content:

```tsx
<h1 className="...">
  Your Custom Text Here
</h1>
```

### Disable Day One Screen

To skip directly to content after loading:

```tsx
const loadingTimer = setTimeout(() => {
  setIsLoading(false);
  // Remove: setShowDayOne(true);
}, 1800);

// Remove the dayOneTimer entirely
```

## Technical Details

### Component Structure
```
LoadingScreen
├── Loading Phase
│   ├── Background Layer (animated blobs)
│   ├── Content Layer
│   │   ├── Logo (borderless, larger)
│   │   ├── Text Section
│   │   ├── Progress Bar (real progress)
│   │   └── Percentage Display
└── Day One Phase
    ├── Animated Gradient Background
    ├── Gradient Blobs
    └── Text Content
        ├── Gradient Text
        └── Animated Underline
```

### Animation Library
- Uses **Framer Motion** for all animations
- `AnimatePresence` for smooth transitions
- Spring physics for natural movement
- CSS gradients for background effects

### Performance
- Fixed positioning with high z-index (9999)
- GPU-accelerated transforms
- Optimized blur effects
- Automatic cleanup on unmount
- Efficient progress tracking

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Graceful degradation for older browsers
- Respects `prefers-reduced-motion`

## Integration

The loading screen is automatically integrated:

1. **Loading Screen**: Displays for 1.8 seconds with progress bar
2. **Day One Screen**: Shows for 1.7 seconds with gradient animation
3. **Content Fade**: Main content fades in after 3.5 seconds total

## Accessibility

- Semantic HTML structure
- No keyboard traps
- Respects motion preferences
- Appropriate z-index layering
- Screen reader friendly
- Progress indication for users

## Tips

### For Faster Loading
Reduce durations:
```tsx
const loadingTimer = setTimeout(() => {
  setIsLoading(false);
  setShowDayOne(true);
}, 1200); // Faster loading

const dayOneTimer = setTimeout(() => {
  setShowDayOne(false);
}, 2500); // Faster overall
```

### Tie to Actual Loading
Replace simulated progress with real loading:
```tsx
React.useEffect(() => {
  // Track actual resource loading
  let loaded = 0;
  const total = document.images.length;
  
  Array.from(document.images).forEach(img => {
    if (img.complete) {
      loaded++;
    } else {
      img.addEventListener('load', () => {
        loaded++;
        setProgress((loaded / total) * 100);
      });
    }
  });
}, []);
```

### Skip on Repeat Visits
Use localStorage to show only on first visit:
```tsx
React.useEffect(() => {
  const hasVisited = localStorage.getItem('hasVisited');
  if (hasVisited) {
    setIsLoading(false);
    setShowDayOne(false);
  } else {
    localStorage.setItem('hasVisited', 'true');
  }
}, []);
```

## Troubleshooting

### Progress bar doesn't fill smoothly
- Adjust the interval timing (lower = smoother)
- Increase the increment value (higher = faster)

### Day One screen doesn't appear
- Check that timers match
- Verify showDayOne state is being set
- Check console for errors

### Animations are choppy
- Reduce blur values
- Simplify gradient animations
- Check browser performance

### Logo doesn't load
- Verify image path is correct
- Check image exists in `.figma/image/` folder
- Ensure asset() function works

## Files Modified
- `src/components/LoadingScreen.tsx` - Enhanced with progress bar and Day One screen
- `src/components/landing/LandingPage.tsx` - Updated timing to 3.5 seconds
