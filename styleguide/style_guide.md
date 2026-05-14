# FitTrack Redesign — Style Guide
## Complete Design System Specification

---

## Color System

### Primary Colors
| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| `--color-primary` | #14B8A6 | rgb(20, 184, 166) | Primary buttons, active states, links |
| `--color-primary-dark` | #0D9488 | rgb(13, 148, 136) | Hover states, pressed buttons |
| `--color-primary-light` | #5EEAD4 | rgb(94, 234, 212) | Highlights, backgrounds, glows |
| `--color-primary-50` | #F0FDFA | rgb(240, 253, 250) | Subtle backgrounds, badges |

### Neutral Colors
| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| `--color-navy` | #0F172A | rgb(15, 23, 42) | Primary text, headings |
| `--color-slate` | #64748B | rgb(100, 116, 139) | Secondary text, icons |
| `--color-slate-light` | #94A3B8 | rgb(148, 163, 184) | Placeholder text, disabled |
| `--color-border` | #E2E8F0 | rgb(226, 232, 240) | Dividers, borders |
| `--color-bg-white` | #FFFFFF | rgb(255, 255, 255) | Primary background |
| `--color-bg-cool` | #F8FAFC | rgb(248, 250, 252) | Card backgrounds, elevated |
| `--color-bg-warm` | #F1F5F9 | rgb(241, 245, 249) | Secondary backgrounds |

### Accent Colors
| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| `--color-coral` | #F97316 | rgb(249, 115, 22) | Achievements, streaks, warnings |
| `--color-coral-light` | #FFF7ED | rgb(255, 247, 237) | Coral backgrounds |
| `--color-lavender` | #A78BFA | rgb(167, 139, 250) | Wellness, yoga, recovery |
| `--color-lavender-light` | #F5F3FF | rgb(245, 243, 255) | Lavender backgrounds |
| `--color-mint` | #34D399 | rgb(52, 211, 153) | Success, completed, positive trends |
| `--color-mint-light` | #ECFDF5 | rgb(236, 253, 245) | Success backgrounds |
| `--color-rose` | #FB7185 | rgb(251, 113, 133) | Errors, destructive actions |
| `--color-rose-light` | #FFF1F2 | rgb(255, 241, 242) | Error backgrounds |

### Gradients
```css
--gradient-primary: linear-gradient(135deg, #14B8A6 0%, #0D9488 100%);
--gradient-coral: linear-gradient(135deg, #F97316 0%, #FB923C 100%);
--gradient-mint: linear-gradient(135deg, #34D399 0%, #10B981 100%);
--gradient-lavender: linear-gradient(135deg, #A78BFA 0%, #8B5CF6 100%);
--gradient-dark: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
--gradient-hero: linear-gradient(135deg, #14B8A6 0%, #0D9488 50%, #0F172A 100%);
```

---

## Typography System

### Font Stack
```css
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
--font-mono: 'JetBrains Mono', ui-monospace, monospace;
```

### Type Scale (Mobile)
| Token | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|------|--------|-------------|----------------|-------|
| `display-lg` | 36px | 800 | 1.1 | -0.03em | Hero numbers, big greetings |
| `display` | 28px | 700 | 1.2 | -0.02em | Screen titles, major headings |
| `heading` | 22px | 600 | 1.3 | -0.01em | Section headers |
| `subheading` | 18px | 600 | 1.4 | 0 | Card titles, subsections |
| `body-lg` | 16px | 400 | 1.5 | 0 | Primary readable text |
| `body` | 14px | 400 | 1.5 | 0.01em | Descriptions, secondary text |
| `caption` | 12px | 500 | 1.4 | 0.02em | Labels, timestamps, badges |
| `stat-lg` | 32px | 700 | 1.0 | -0.02em | Big metric numbers |
| `stat-sm` | 14px | 500 | 1.2 | 0.01em | Metric labels |

### Type Scale (Desktop 1280px+)
| Token | Size | Weight | Usage |
|-------|------|--------|-------|
| `display-lg` | 48px | 800 | Hero numbers |
| `display` | 36px | 700 | Screen titles |
| `heading` | 26px | 600 | Section headers |
| `subheading` | 20px | 600 | Card titles |
| `stat-lg` | 40px | 700 | Big metrics |

---

## Spacing System

### Base Unit: 4px
| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 4px | Tight gaps, icon padding |
| `--space-2` | 8px | Small gaps, inline spacing |
| `--space-3` | 12px | Component internal padding |
| `--space-4` | 16px | Standard padding, card gutters |
| `--space-5` | 20px | Medium gaps |
| `--space-6` | 24px | Section padding |
| `--space-8` | 32px | Large section gaps |
| `--space-10` | 40px | Section margins |
| `--space-12` | 48px | Major section breaks |
| `--space-16` | 64px | Page-level spacing |

### Layout Grid
- **Mobile:** Single column, 16px horizontal padding
- **Tablet:** 2-column grid, 24px horizontal padding, 16px gap
- **Desktop:** 12-column grid, 32px horizontal padding, 24px gap
- **Max Width:** 1440px centered

---

## Component Specifications

### Buttons

#### Primary Button
```
Background: var(--color-primary)
Text: #FFFFFF
Font: 16px, weight 600
Padding: 14px 24px
Border-radius: 12px
Height: 52px (mobile) / 48px (desktop)
Shadow: shadow-sm
Hover: background var(--color-primary-dark), shadow-md, translateY(-1px)
Active: scale(0.97), shadow-sm
Disabled: opacity 0.5, cursor not-allowed
```

#### Secondary Button
```
Background: transparent
Border: 1.5px solid var(--color-border)
Text: var(--color-navy)
Font: 16px, weight 500
Padding: 14px 24px
Border-radius: 12px
Hover: background var(--color-bg-cool), border-color var(--color-slate)
```

#### Pill Button (Filter/Tag)
```
Background: var(--color-bg-cool)
Text: var(--color-slate)
Font: 14px, weight 500
Padding: 8px 16px
Border-radius: 20px
Active: background var(--color-primary-50), text var(--color-primary), font-weight 600
Hover: background var(--color-bg-warm)
```

#### Icon Button
```
Size: 48px x 48px
Background: var(--color-bg-cool)
Border-radius: 12px
Icon: 24px, var(--color-slate)
Hover: background var(--color-bg-warm), icon var(--color-navy)
Active: scale(0.95)
```

### Cards

#### Standard Card
```
Background: var(--color-bg-white)
Border-radius: 16px
Padding: 16px
Shadow: shadow-sm
Border: 1px solid var(--color-border)
Hover: shadow-md, translateY(-2px)
```

#### Stat Card
```
Background: var(--color-bg-cool)
Border-radius: 16px
Padding: 20px
No border
Accent: 3px left border in category color
```

#### Workout Card
```
Background: var(--color-bg-white)
Border-radius: 16px
Overflow: hidden
Image: 16:9 aspect ratio, top
Content padding: 16px
Shadow: shadow-sm
Hover: shadow-md, image scale(1.05) with overflow hidden
```

### Input Fields

#### Text Input
```
Background: var(--color-bg-cool)
Border: 1.5px solid var(--color-border)
Border-radius: 12px
Height: 52px
Padding: 0 16px
Font: 16px var(--font-sans)
Placeholder: var(--color-slate-light)
Focus: border-color var(--color-primary), shadow-glow
Error: border-color var(--color-rose), background var(--color-rose-light)
```

#### Search Input
```
Same as Text Input + 
Left icon: Search 20px, var(--color-slate)
Padding-left: 44px
```

### Navigation

#### Bottom Tab Bar (Mobile)
```
Background: var(--color-bg-white)
Border-top: 1px solid var(--color-border)
Height: 64px + safe area inset
Padding: 8px 0
Position: fixed bottom
Backdrop-filter: blur(12px) (iOS)
```

#### Tab Item
```
Flex: 1, centered column
Icon: 24px
Label: 11px, weight 500, margin-top 4px
Inactive: icon outline, color var(--color-slate)
Active: icon filled, color var(--color-primary), label weight 600
```

### Progress Indicators

#### Circular Progress Ring
```
Size: 120px (mobile) / 160px (desktop)
Stroke width: 8px
Track color: var(--color-bg-warm)
Fill color: var(--color-primary)
Line cap: round
Animation: stroke-dasharray transition 1s ease-out
```

#### Linear Progress Bar
```
Height: 8px
Border-radius: 4px
Track: var(--color-bg-warm)
Fill: var(--color-primary)
Animation: width transition 0.6s ease-out
```

### Badges

#### Difficulty Badge
```
Font: 12px, weight 600
Padding: 4px 10px
Border-radius: 20px
Beginner: bg var(--color-mint-light), text #059669
Intermediate: bg #FEF3C7, text #D97706
Advanced: bg var(--color-rose-light), text #E11D48
```

#### Duration Badge
```
Background: rgba(15, 23, 42, 0.7)
Color: #FFFFFF
Font: 12px, weight 500
Padding: 4px 10px
Border-radius: 20px
Icon: Clock 12px, margin-right 4px
```

---

## Shadows
```css
--shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.05);
--shadow-md: 0 4px 12px rgba(15, 23, 42, 0.08);
--shadow-lg: 0 12px 32px rgba(15, 23, 42, 0.12);
--shadow-glow-primary: 0 0 20px rgba(20, 184, 166, 0.25);
--shadow-glow-coral: 0 0 20px rgba(249, 115, 22, 0.25);
```

---

## Border Radius
```css
--radius-sm: 8px;    /* Small elements, tags */
--radius-md: 12px;   /* Buttons, inputs */
--radius-lg: 16px;   /* Cards */
--radius-xl: 20px;   /* Modals, large containers */
--radius-full: 9999px; /* Pills, avatars */
```

---

## Z-Index Scale
```css
--z-base: 0;
--z-elevated: 10;
--z-sticky: 100;
--z-dropdown: 200;
--z-modal: 300;
--z-toast: 400;
--z-tooltip: 500;
```

---

## Responsive Breakpoints
```css
--breakpoint-sm: 640px;   /* Small tablets */
--breakpoint-md: 768px;   /* Tablets */
--breakpoint-lg: 1024px;  /* Small desktops */
--breakpoint-xl: 1280px;  /* Desktops */
--breakpoint-2xl: 1536px; /* Large screens */
```

---

## Animation Tokens
```css
--duration-fast: 150ms;
--duration-normal: 250ms;
--duration-slow: 400ms;
--duration-celebration: 600ms;
--ease-default: cubic-bezier(0.4, 0, 0.2, 1);
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
```

---

## Iconography Rules
1. **Navigation icons:** 24px, 2px stroke, rounded caps
2. **Inline icons:** 20px, 1.5px stroke
3. **Badge icons:** 16px, 2px stroke
4. **Active state:** Filled or solid, primary color
5. **Inactive state:** Outlined, slate color
6. **Consistent metaphor:** Use the same icon for the same concept throughout
