# FitTrack Redesign — Mood Board & Visual Direction

## Design Philosophy
**"Energized Clarity"** — A design language that motivates action through bold, clean visuals while maintaining the clarity and simplicity that fitness beginners need. Every element should feel purposeful, modern, and energizing without being overwhelming.

---

## Brand Essence
| Attribute | Expression |
|-----------|------------|
| **Energetic** | Bold accent colors, dynamic motion, confident typography |
| **Clean** | Ample whitespace, clear hierarchy, uncluttered layouts |
| **Approachable** | Rounded corners, friendly icons, warm gradients |
| **Motivating** | Progress visualization, achievement celebrations, personal greeting |
| **Professional** | Consistent spacing, polished micro-interactions, reliable data presentation |

---

## Color Direction

### Primary Palette
```
Electric Teal    #14B8A6  → Primary brand color, CTAs, active states
                 Usage: Start Workout buttons, active nav tabs, key actions

Deep Navy        #0F172A  → Text, headers, dark UI elements
                 Usage: Primary text, headings, dark mode backgrounds

Soft Slate       #64748B  → Secondary text, icons, subtle elements
                 Usage: Labels, descriptions, inactive states
```

### Secondary/Accent Colors
```
Sunset Coral     #F97316  → Warm accent, achievements, streaks, urgency
                 Usage: Personal records, streak flames, celebration moments

Lavender Mist    #A78BFA  → Cool accent, yoga/mindfulness content
                 Usage: Recovery content, meditation, wellness features

Mint Fresh       #34D399  → Success states, positive metrics, completed tasks
                 Usage: Workout complete, goals achieved, positive trends
```

### Background Colors
```
Pure White       #FFFFFF  → Primary background
Cool Gray-50     #F8FAFC  → Card backgrounds, elevated surfaces
Warm Gray-100    #F1F5F9  → Secondary backgrounds, dividers
```

### Gradient Accents
```
Hero Gradient:    linear-gradient(135deg, #14B8A6 0%, #0D9488 100%)
Card Gradient:    linear-gradient(135deg, #F97316 0%, #FB923C 100%)
Success Glow:     linear-gradient(135deg, #34D399 0%, #10B981 100%)
```

---

## Typography Direction

### Font Family: Inter
A modern, highly legible sans-serif that conveys professionalism while remaining approachable. Excellent at small sizes for mobile fitness apps.

### Type Scale
| Token | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| Display | 36px | 800 | 1.1 | Hero greetings, large numbers |
| H1 | 28px | 700 | 1.2 | Screen titles |
| H2 | 22px | 600 | 1.3 | Section headers |
| H3 | 18px | 600 | 1.4 | Card titles, subsections |
| Body | 16px | 400 | 1.5 | Primary readable text |
| Body Small | 14px | 400 | 1.5 | Descriptions, secondary text |
| Caption | 12px | 500 | 1.4 | Labels, timestamps, badges |
| Stat Large | 32px | 700 | 1.0 | Big metric numbers |
| Stat Small | 14px | 500 | 1.2 | Metric labels |

---

## Visual Elements

### Shape Language
- **Cards:** 16px border-radius — friendly but structured
- **Buttons:** 12px border-radius (primary), 24px pill (secondary/outline)
- **Avatars:** 50% border-radius (circular)
- **Input Fields:** 12px border-radius
- **Badges/Pills:** 20px border-radius (fully rounded)
- **Progress Rings:** 8px stroke width, rounded line caps

### Shadow System
| Token | Value | Usage |
|-------|-------|-------|
| shadow-sm | 0 1px 2px rgba(15,23,42,0.05) | Subtle card elevation |
| shadow-md | 0 4px 12px rgba(15,23,42,0.08) | Cards, dropdowns |
| shadow-lg | 0 12px 32px rgba(15,23,42,0.12) | Modals, floating elements |
| shadow-glow | 0 0 20px rgba(20,184,166,0.3) | Active/selected states |

### Icon Style
- **Style:** Outlined (2px stroke), rounded line caps
- **Library:** Lucide React icons
- **Size:** 24px (navigation), 20px (inline), 16px (badges)
- **Active state:** Filled with primary color
- **Inactive state:** Outlined with slate color

---

## Imagery Direction

### Photography Style
- High-energy fitness photography with warm lighting
- Diverse body types and fitness levels represented
- Authentic, candid workout moments (not overly posed)
- Bright, natural lighting with slight teal/orange color grade
- Clean backgrounds without distracting elements

### Illustration Style
- Minimal, geometric shapes for empty states
- Teal-to-navy gradient accents
- Subtle animated micro-illustrations for achievements

### Workout Thumbnails
- 16:9 aspect ratio
- Consistent color grading (slight warm tone)
- Clear focal point showing the exercise/movement
- Difficulty badge overlaid in top-right corner

---

## Animation & Motion Principles

### Timing
- **Micro-interactions:** 150ms (button taps, toggles)
- **Transitions:** 250ms (screen changes, expansions)
- **Celebrations:** 600ms (achievement unlocks, workout complete)
- **Easing:** cubic-bezier(0.4, 0, 0.2, 1) for all animations

### Motion Patterns
- **Buttons:** Subtle scale(0.97) on press, scale(1) on release
- **Cards:** Gentle lift on hover (translateY -2px + shadow increase)
- **Progress:** Animated fill from 0 to value on mount
- **Page transitions:** Slide from right for drill-down, fade for tabs
- **Numbers:** Count-up animation for stats on scroll into view

### Key Animations
- Circular progress ring: SVG stroke-dasharray animation
- Workout timer: Smooth digit flip or fade transition
- Achievement unlock: Scale + glow pulse celebration
- Tab switch: Underline slide animation
- Pull-to-refresh: Rotating spinner with brand color

---

## Mood References

### Keywords
Energetic, Clean, Modern, Motivating, Approachable, Premium, Fresh

### App References (Best-in-Class Elements)
1. **Strava** — Clean data visualization, motivating progress tracking
2. **Nike Training Club** — Bold typography, high-energy imagery
3. **Headspace** — Approachable rounded UI, calming yet engaging
4. **MyFitnessPal** — Clear data hierarchy, functional layout
5. **Apple Fitness+** — Premium feel, seamless transitions, elegant metrics

---

## Responsive Strategy

### Mobile First (375px - 428px)
- Single column layout
- Bottom tab navigation
- Full-width cards
- Thumb-friendly touch targets (min 48px)
- Stacked content with clear vertical rhythm

### Tablet (768px - 1024px)
- Two-column grid for workout catalog
- Side navigation or persistent bottom nav
- Wider cards with more info density
- Split layout for active workout (timer left, details right)

### Desktop (1280px+)
- Multi-column dashboard with widgets
- Persistent sidebar navigation
- Large data visualizations
- Hover states for interactive elements
- Max-width container (1440px) with centered layout

---

## Accessibility Commitments
- Minimum 4.5:1 contrast ratio for all text
- 48px minimum touch targets on mobile
- Reduced motion support for all animations
- Screen reader optimized with proper ARIA labels
- Focus indicators visible for keyboard navigation
- Color is never the sole indicator of state
