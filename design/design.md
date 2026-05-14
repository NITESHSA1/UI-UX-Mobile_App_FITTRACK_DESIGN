# FitTrack — High-Fidelity Redesign
## Complete Application Design Specification

---

## Overview
FitTrack is a mobile-first fitness tracking application redesigned to address 32 usability issues identified through heuristic evaluation. The redesign transforms low-fidelity wireframes into a polished, high-fidelity experience with consistent navigation, rich data visualization, motivating progress tracking, and accessible design patterns.

**Key Improvements Over Original:**
- Standardized 4-tab navigation across ALL screens
- Added "Continue as Guest" option on login
- Exercise demo guidance accessible during active workout
- Favorites and Recently Done sections in workout catalog
- Customizable dashboard widgets
- Rich empty states with encouraging CTAs
- Slide-to-complete gesture for workout finish
- Full error state and validation design
- Responsive layouts for mobile → tablet → desktop

---

## Design System

### Color Palette
| Token | Value | Usage |
|-------|-------|-------|
| Primary | #14B8A6 | CTAs, active nav, links, progress fills |
| Primary Dark | #0D9488 | Hover/pressed states |
| Primary Light | #5EEAD4 | Highlights, glows |
| Primary 50 | #F0FDFA | Subtle backgrounds |
| Navy | #0F172A | Primary text, headings |
| Slate | #64748B | Secondary text, inactive icons |
| Slate Light | #94A3B8 | Placeholders, disabled |
| Border | #E2E8F0 | Dividers, card borders |
| BG White | #FFFFFF | Primary background |
| BG Cool | #F8FAFC | Card backgrounds |
| BG Warm | #F1F5F9 | Secondary backgrounds |
| Coral | #F97316 | Achievements, streaks, warnings |
| Coral Light | #FFF7ED | Warm accent backgrounds |
| Lavender | #A78BFA | Wellness, yoga content |
| Lavender Light | #F5F3FF | Wellness backgrounds |
| Mint | #34D399 | Success, positive trends |
| Mint Light | #ECFDF5 | Success backgrounds |
| Rose | #FB7185 | Errors, destructive |
| Rose Light | #FFF1F2 | Error backgrounds |

### Typography
Font: Inter (Google Fonts)

| Token | Mobile | Desktop | Weight | Line Height |
|-------|--------|---------|--------|-------------|
| Display | 28px | 36px | 700 | 1.2 |
| H1 | 22px | 26px | 600 | 1.3 |
| H2 | 18px | 20px | 600 | 1.4 |
| Body | 16px | 16px | 400 | 1.5 |
| Body Small | 14px | 14px | 400 | 1.5 |
| Caption | 12px | 12px | 500 | 1.4 |
| Stat Large | 32px | 40px | 700 | 1.0 |
| Stat Small | 14px | 14px | 500 | 1.2 |

### Spacing
Base unit: 4px. Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64.

### Shadows
- sm: 0 1px 2px rgba(15,23,42,0.05)
- md: 0 4px 12px rgba(15,23,42,0.08)
- lg: 0 12px 32px rgba(15,23,42,0.12)
- glow: 0 0 20px rgba(20,184,166,0.25)

### Border Radius
- sm: 8px | md: 12px | lg: 16px | xl: 20px | full: 9999px

---

## Global Interactions & Animations

### Animation Tokens
| Token | Duration | Easing |
|-------|----------|--------|
| Fast | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Normal | 250ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Slow | 400ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Celebration | 600ms | cubic-bezier(0.68, -0.55, 0.265, 1.55) |

### Global Behaviors

**Page Load Sequence:**
- Skeleton screens display for 400ms while data "loads"
- Content fades in with stagger: each section delayed by 50ms
- Stats count up from 0 to final value over 800ms

**Button Interactions:**
- Hover: translateY(-1px), shadow-md, 150ms
- Active/Press: scale(0.97), 100ms
- Focus: ring-2 ring-primary ring-offset-2

**Card Interactions:**
- Hover: translateY(-2px), shadow-md, 150ms
- Tap: scale(0.98), 100ms

**Tab Switching:**
- Active indicator slides horizontally, 250ms ease
- Content cross-fades, 200ms

**Pull-to-Refresh (Mobile):**
- Spinner rotates with primary color
- Bouncy overscroll feel

**Scroll Behavior:**
- Smooth scroll across all navigation
- Sticky headers with backdrop-blur on scroll

---

## Shared Components

### Bottom Navigation Bar
Fixed at bottom of viewport on mobile. 64px height + safe area inset.

**Structure:**
- 4 equally-spaced tabs: Home, Workouts, Progress, Profile
- Each tab: Icon (24px) + Label (11px)
- Background: White with border-top and subtle backdrop-blur
- Active tab: Filled icon in Primary color, label weight 600
- Inactive tab: Outlined icon in Slate, label weight 500
- Active indicator: Small dot (4px) above active icon, Primary color

**Tab Icons (Lucide):**
- Home: Home icon
- Workouts: Dumbbell icon
- Progress: TrendingUp icon
- Profile: User icon

**Desktop:** Hidden. Replaced with sidebar navigation.

### Sidebar Navigation (Desktop)
Fixed left sidebar, 240px wide.

**Structure:**
- App logo at top (branded text "FitTrack" with activity icon)
- Navigation items stacked vertically with 8px gap
- Each item: Icon (20px) + Label (14px), padding 12px 16px
- Active: Background Primary/10, text Primary, rounded-lg
- Inactive: Transparent, text Slate
- Hover: Background BG Cool

### Top Header Bar
Sticky at top, 56px height.

**Structure:**
- Left: Page title (Display size) or back button
- Right: Action icons (notification bell, settings gear)
- Background: White/transparent with backdrop-blur when scrolled
- Bottom border: 1px Border (visible only when scrolled)

### Primary Button
Background: Primary gradient. Text: White, 16px, weight 600.
Height: 52px. Border-radius: 12px. Shadow: sm.
Padding: 14px 24px.

### Secondary Button
Background: Transparent. Border: 1.5px solid Border.
Text: Navy, 16px, weight 500. Border-radius: 12px.

### Pill Button/Filter
Background: BG Cool. Text: Slate, 14px, weight 500.
Padding: 8px 16px. Border-radius: 20px (full).
Active: BG Primary/10, text Primary, weight 600.

### Standard Card
Background: White. Border-radius: 16px.
Padding: 16px. Shadow: sm.
Border: 1px solid Border (optional, subtle).
Hover: shadow-md, translateY(-2px).

### Stat Card
Background: BG Cool. Border-radius: 16px.
Padding: 20px. Left border: 3px solid accent color.

### Text Input
Background: BG Cool. Border: 1.5px solid Border.
Border-radius: 12px. Height: 52px.
Padding: 0 16px. Font: 16px.
Focus: Border Primary, shadow-glow.
Error: Border Rose, BG Rose Light.

### Search Input
Same as Text Input + Search icon (20px, Slate) left-aligned.
Padding-left: 44px.

### Circular Progress Ring
SVG circle with stroke-dasharray animation.
Size: 120px mobile / 160px desktop.
Stroke: 8px, rounded caps.
Track: BG Warm. Fill: Primary.
Animation: Fill transitions over 1s ease-out on mount.

### Difficulty Badge
Font: Caption, weight 600. Padding: 4px 10px.
Border-radius: 20px.
- Beginner: BG Mint Light, text green-600
- Intermediate: BG yellow-50, text amber-600
- Advanced: BG Rose Light, text rose-600

### Workout Card
Background: White. Border-radius: 16px. Overflow: hidden.
Image: Top, 16:9 ratio, object-fit cover.
Content: Padding 16px.
- Title: H2 size, weight 600, Navy
- Meta row: Difficulty badge + Duration badge
- Rating: Star icons (16px) + count
Hover: shadow-md, image scale(1.05) with overflow hidden.

### Empty State
Centered illustration (geometric shapes in Primary/Lavender).
Title: H1, "Nothing here yet"
Description: Body, Slate, encouraging CTA text
Action: Secondary or Primary button to take first action

---

## Screen: Login

### Layout
Full-screen centered layout. Max-width: 420px centered on larger screens.
Vertical padding: 48px top, 24px bottom.
Background: White.

### Elements (top to bottom)

**1. Logo Section**
- Activity icon (48px, Primary color) centered
- "FitTrack" text: Display size, weight 800, Navy, centered
- Tagline: "Your Fitness Journey, Simplified" — Body Small, Slate, centered
- Spacing: 48px from top

**2. Login Form**
- Email input: Text Input component with Mail icon prefix
- Password input: Text Input component with Lock icon prefix + eye toggle
- "Forgot Password?" link: Caption, Primary, right-aligned
- Login button: Primary Button, full width, "Log In"
- Spacing: 32px gap between inputs

**3. Divider**
- Horizontal line with "or" text in center
- Line: Border color. Text: Caption, Slate.

**4. Social Login**
- Two icon buttons side by side:
  - Google: White card with Google "G" logo
  - Apple: Navy card with Apple logo (white icon)
- Size: 56px x 56px each. Border-radius: 12px.

**5. Guest Option**
- "Continue as Guest" — text button, Primary color
- Below: "Explore the app without an account" — Caption, Slate

**6. Sign Up CTA (Bottom)**
- "Don't have an account? Sign Up" — Body Small
- "Sign Up" link: Primary, weight 600

### Error States
- Email: Inline validation — "Please enter a valid email" in Rose
- Password: "Password must be at least 8 characters"
- General: Toast notification at top for server errors

### Animations
- Logo fades in + translateY(20px → 0), 400ms
- Form fields stagger in, 50ms delay each
- Button press: scale(0.97), 100ms

---

## Screen: Dashboard (Home)

### Layout
Mobile: Single column, 16px horizontal padding.
Desktop: 2-column grid. Left column (60%): Main content. Right column (40%): Sidebar widgets.
Background: BG Cool.

### Elements (top to bottom)

**1. Header Greeting**
- "Good morning, Sarah!" — Display, Navy
- "Let's crush your goals today" — Body, Slate
- Right: Notification bell icon (with red dot badge if unread)

**2. Daily Stats Row**
Horizontal scroll on mobile, grid on desktop.
3 Stat Cards side by side:
- **Steps Card:** Footprints icon, "Steps" label, "8,432" stat, "+12% vs yesterday" trend (Mint), mini sparkline
- **Calories Card:** Flame icon, "Calories" label, "342" stat, "On target" badge
- **Active Time:** Timer icon, "Active Min" label, "45" stat, "Goal: 60" subtext
Each card: Stat Card component with respective accent color.

**3. Continue Workout Card (Conditional)**
Shown when user has an in-progress workout.
Standard Card with:
- "Continue Where You Left Off" — H2
- Workout thumbnail (small, 60px square, rounded)
- Workout name + progress bar ("3 of 8 exercises")
- "Resume" button: Primary, small
- Background: Subtle gradient tint

**4. Quick Start Section**
- "Quick Start" — H1
- Large Primary Button: "Start New Workout" with Play icon
- Below: Horizontal scroll of "Recent" workout pills (3-4 items)

**5. Today's Goal Card**
Standard Card:
- "Today's Goal" — H2
- Circular progress ring (65% filled) + "3 of 5 workouts this week"
- Motivational text: "2 more to reach your weekly goal!"
- Small Mint accent

**6. Recommended Workouts**
- "Recommended For You" — H1 + "See All" link
- Horizontal scroll of Workout Cards (3 visible)
- Each: Thumbnail, title, duration, difficulty badge

**7. Weekly Activity Chart**
- "This Week" — H1
- Bar chart showing last 7 days
- Bars: Primary for workout days, BG Warm for rest days
- Height: 120px
- X-axis: Day initials (M, T, W, T, F, S, S)

### Animations
- Stats count up from 0 on load, 800ms
- Cards fade in with stagger, 50ms each
- Progress ring animates fill on mount, 1s
- Bar chart bars grow from bottom, 400ms stagger

### Empty State (First Visit)
- Personalized welcome card replaces Continue Workout
- "Welcome to FitTrack, Sarah!" + setup CTA
- Recommended shows popular workouts instead of personalized

---

## Screen: Workout Catalog

### Layout
Mobile: Single column. Desktop: 2-column grid for workout cards.
Background: BG Cool.

### Elements (top to bottom)

**1. Search Bar**
- Search Input component, full width
- Placeholder: "Search workouts, exercises..."

**2. Category Filter Pills**
Horizontal scroll row of Pill Buttons:
- "All" (default active), "Cardio", "Strength", "Yoga", "HIIT", "Recovery"
- Active: Primary tint background, Primary text

**3. Difficulty Filter**
Secondary row of smaller pills:
- "All Levels", "Beginner", "Intermediate", "Advanced"

**4. Favorites Section (If user has favorites)**
- "Your Favorites" — H1
- Horizontal scroll of compact workout cards
- Star icon (filled, Coral) on each card

**5. Recently Completed (If history exists)**
- "Recently Done" — H1
- Horizontal scroll, same format as Favorites
- Clock icon + "2 days ago" timestamp

**6. All Workouts Grid**
- "All Workouts" — H1 + count badge ("24 workouts")
- Mobile: Single column list
- Tablet/Desktop: 2-column grid
- Workout Card components

**Workout Card Contents:**
- Thumbnail image (16:9, gradient overlay at bottom)
- Duration badge (top-right of image)
- Title: H2, weight 600
- Meta row: Difficulty badge + Star rating (1-5) + review count
- Bottom: Calories burn estimate + Equipment tag

**7. Load More**
- "Load More" secondary button at bottom
- Or infinite scroll with spinner

### Animations
- Filter pills: Active indicator slides between pills, 250ms
- Cards: Fade in + translateY(10px → 0), stagger 30ms
- Card hover: Image scale(1.05), shadow increase
- Search: Expand focus ring on tap

### Empty State (Search)
- Search illustration
- "No workouts found" — H1
- "Try different keywords or filters" — Body
- "Clear Filters" button

---

## Screen: Active Workout

### Layout
Full-screen immersive layout. Background: Navy (dark mode for focus).
All text: White or light gray.
Top and bottom safe area padding.

### Elements (top to bottom)

**1. Top Bar**
- Left: ChevronLeft icon + "Exit" text button (Rose tint, confirms on tap)
- Center: Workout name — H2, White
- Right: "..." more options menu (sound settings, etc.)

**2. Exercise Progress**
- "Exercise 3 of 8" — Caption, Slate Light
- Linear progress bar: 8px height, rounded
- Fill: Primary. Track: White/10

**3. Exercise Demo (Expandable)**
- Collapsed: Small "How to do this?" text button
- Expanded: Exercise GIF/image (16:9) + form tips bullet list
- Animation: Smooth height expansion, 300ms

**4. Timer Circle (Center Hero)**
- Large circular progress ring (200px mobile / 280px desktop)
- Center: Large timer display "00:45" — Display size, White
- Below timer: "Seconds remaining" — Caption
- Ring fill: Primary, animates smoothly

**5. Exercise Info**
- Exercise name: H1, White, centered
- "12 reps x 3 sets" — Body, Slate Light
- Current set indicator: 3 dots, active one filled Primary

**6. Navigation Controls**
Row of 3 buttons:
- Previous: SkipBack icon (48px circular button, White/10 bg)
- Play/Pause: Large circular (64px), Primary bg, White icon
- Next: SkipForward icon (48px circular button, White/10 bg)

**7. Upcoming Preview**
- "Up Next: Push-ups" — Caption, Slate Light
- Small thumbnail of next exercise (40px square)

### Slide to Complete
At final exercise, a "Slide to Finish" slider appears at bottom:
- Track: White/10, rounded-full
- Thumb: Primary gradient, shows check icon
- Text: "Slide to complete workout"
- On complete: Celebration animation (confetti, success sound cue)

### Animations
- Timer: Digit updates with subtle pulse
- Progress ring: Smooth SVG stroke animation
- Exercise transition: Cross-fade, 200ms
- Play/pause: Icon morphs with scale bounce
- Slide complete: Confetti burst + screen flash Mint

### Exit Confirmation
Tapping "Exit" shows modal:
- "End Workout?" — H1
- "Your progress will be saved" — Body
- "Save & Exit" (Primary) + "Cancel" (Secondary) + "Discard" (Rose text)

---

## Screen: Progress Tracking

### Layout
Mobile: Single column. Desktop: Left sidebar (280px) filters + main content area.
Background: BG Cool.

### Elements (top to bottom)

**1. Header**
- "My Progress" — Display
- Date range selector: Week / Month / Year pill toggle
- Active: Primary bg, White text. Inactive: BG Cool, Slate text.

**2. Summary Stats Row**
3 large stat cards:
- **Workouts:** "47" (Stat Large) + "Total Workouts" label + trending up icon
- **Calories:** "24,500" + "Calories Burned" + flame icon
- **Active Days:** "38" + "Active Days" + calendar icon
Each: White card, centered, icon in Primary above number.

**3. Main Chart**
White card, full width, padding 20px.
- Chart title: "Weight Trend" (or selected metric)
- Smooth area chart showing data over selected time range
- Primary color fill with gradient opacity
- Grid lines: Border color, subtle
- Tooltip on hover/tap: Exact value + date
- Y-axis label: Unit (lbs/kg)
- Height: 240px mobile / 320px desktop

**4. Secondary Metrics Tabs**
Horizontal pill tabs: "Weight", "Body Fat", "Muscle", "Measurements"
Changes the chart data on tap.

**5. Achievements Section**
- "Achievements" — H1 + "View All" link
- Grid of achievement cards (2x4 on mobile, 4x2 on desktop)
- Each card: Icon (40px) + Title + Description + unlock date
- Unlocked: Full color icon, full opacity
- Locked: Gray icon, 40% opacity, lock overlay
- Recent unlocks: Subtle glow animation

**6. Personal Records**
- "Personal Records" — H1
- List of PR cards:
  - Exercise name + record value + date achieved
  - Trophy icon in Coral for recent, Gold for older
  - "New!" badge for records set this week

### Animations
- Stats count up on scroll into view
- Chart draws from left to right on mount, 1.2s
- Achievement cards stagger fade in
- New PRs: Trophy icon bounces in with celebration easing

### Empty State (No Data)
- Large chart placeholder with dotted outline
- "Start Your First Workout" — H1
- "Your progress will appear here" — Body
- "Browse Workouts" Primary button

---

## Screen: User Profile

### Layout
Mobile: Single column. Desktop: 2-column layout (info left, settings right).
Background: BG Cool.

### Elements (top to bottom)

**1. Profile Header Card**
White card with centered content:
- Avatar: 80px circle, user photo or initials gradient background
- Name: "Sarah Mitchell" — H1
- Member since: "Member since Jan 2026" — Caption, Slate
- Edit profile button: Small secondary button, Pencil icon

**2. Body Stats Row**
Horizontal row of 3 compact stat cards:
- Height: "5'6" / 168cm"
- Weight: "142 lbs / 64kg"
- Age: "28 years"
Each: BG Cool card, centered, icon above value.

**3. Goals Section**
White card:
- "My Goals" — H2 + Edit link
- Goal items with progress:
  - "Lose 15 lbs" — progress bar at 60%
  - "Workout 3x/week" — progress bar at 80%
  - "Run 5K" — progress bar at 30%
- Each: Goal name + progress bar + percentage

**4. Menu List**
White card with vertical list:
- Workout History (Clock icon) + chevron
- Notifications (Bell icon) + toggle switch + chevron
- Connected Apps (Smartphone icon) + chevron
- Help & Support (HelpCircle icon) + chevron
- Settings (Settings icon) + chevron
Each item: Icon (20px, Primary) + Label (Body) + Right element, padding 16px, border-bottom Border.

**5. Logout Section**
- "Log Out" — text button, Rose color, centered
- Confirmation modal on tap

### Animations
- Profile card: Fade in on load
- Progress bars: Animate fill width on scroll into view
- Menu items: Background highlight on hover/tap, 150ms
- Logout modal: Scale in from center, 250ms

---

## Assets Summary

### Images to Generate
1. **Login background pattern** — Subtle geometric shapes, teal tones, abstract
2. **Workout thumbnails (6)** — High-energy fitness photography:
   - Full Body HIIT
   - Morning Yoga Flow
   - Core Crusher
   - Upper Body Strength
   - Cardio Blast
   - Recovery Stretch
3. **Empty state illustration** — Minimal geometric, teal/lavender gradient shapes
4. **Achievement icons (8)** — Trophy, flame, star, medal, crown, target, lightning, heart
5. **User avatar placeholder** — Abstract gradient portrait
6. **Exercise demo images (4)** — Squat, push-up, lunge, plank form guidance

### Icons (Lucide React)
Navigation, actions, stats — all outlined style, 2px stroke, rounded caps.

---

## Responsive Behavior

### Mobile (< 768px)
- Bottom tab navigation (4 tabs)
- Single column layouts
- Full-width cards with 16px padding
- Hamburger menu for secondary actions
- Touch-optimized: 48px+ tap targets

### Tablet (768px - 1023px)
- Bottom tab navigation or collapsible sidebar
- 2-column grid for workout cards
- Wider charts and stats
- 24px horizontal padding

### Desktop (1024px+)
- Persistent left sidebar (240px)
- Multi-column layouts
- Max-width container: 1280px centered
- Hover states on all interactive elements
- Larger data visualizations

---

## Accessibility Notes
1. All interactive elements: 48px minimum touch target
2. Color contrast: 4.5:1 minimum for text
3. Focus indicators: Visible ring on all focusable elements
4. Screen reader: ARIA labels on all icons, buttons
5. Reduced motion: Respect prefers-reduced-motion
6. Color independence: Never use color alone to convey state
