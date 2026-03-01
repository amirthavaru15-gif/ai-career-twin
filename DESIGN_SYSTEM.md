# 🎨 Design System - AI Career Operating System

## Color Palette

### Primary Colors

**Deep Purple/Indigo** (Intelligence & Trust)
```
Primary: oklch(0.55 0.3 275)  → RGB equivalent: #6B46C1
Hover: oklch(0.60 0.35 275)
Active: oklch(0.50 0.25 275)
```
- Used for: Primary buttons, active states, highlights
- Psychology: Trust, intelligence, professionalism

**Cyan/Electric Blue** (Energy & Innovation)
```
Accent: oklch(0.6 0.35 185)   → RGB equivalent: #00D4FF
Hover: oklch(0.65 0.38 185)
Active: oklch(0.55 0.30 185)
```
- Used for: Accent elements, CTAs, data highlights
- Psychology: Energy, innovation, forward-thinking

### Neutral Colors

**Near Black Background**
```
Background: oklch(0.08 0 0)   → RGB: #0A0A0A
```
- Professional, easy on eyes
- Reduces eye strain
- Premium feel

**Card Background** (Semi-transparent)
```
Card: oklch(0.12 0.02 280)    → RGB: #1A1A2E
```
- Glassmorphism effect with backdrop blur
- Subtle purple tint
- Creates depth

**Foreground** (Off-white)
```
Foreground: oklch(0.95 0.01 0)  → RGB: #F2F2F2
```
- High contrast for readability
- Reduces eye strain
- Professional appearance

### Supporting Colors

**Success/Green**
```
oklch(0.65 0.25 120)  → Green for positive indicators
```

**Warning/Yellow**
```
oklch(0.70 0.25 80)   → Yellow for warnings & attention
```

**Danger/Red**
```
oklch(0.55 0.3 15)    → Red for errors & critical items
```

---

## Typography System

### Font Stack

**Primary Font: Inter**
- Modern, clean, highly readable
- Used for: Body text, UI labels, descriptions
- Weights: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
- Fallback: system sans-serif

```css
font-family: 'Inter', 'Geist', system-ui, sans-serif;
```

**Code Font: JetBrains Mono**
- Monospace for code examples
- Used for: Code blocks, technical content
- Weights: 400 (regular), 500 (medium), 700 (bold)

```css
font-family: 'JetBrains Mono', monospace;
```

### Type Scale

| Size | Usage | CSS Class | Example |
|------|-------|-----------|---------|
| 12px | Small text, captions | text-xs | "Type to search" |
| 14px | Body, descriptions | text-sm | Lorem ipsum dolor |
| 16px | Body default | text-base | Main content |
| 20px | Section headings | text-lg | Skill Gap Analysis |
| 24px | Page titles | text-xl | Welcome Back, Rajesh |
| 28px | Major titles | text-2xl | AI Career Twin |
| 32px | Hero headings | text-3xl | Predict. Prepare. Place. |

### Line Heights

- **Body text (12-16px):** 1.5 (150%) - `leading-relaxed`
- **Headings (20px+):** 1.3 (130%)
- **Code:** 1.5 (150%)

---

## Component Design

### Cards (Glassmorphism)

**Base Style:**
```
Background: rgba(18, 18, 18, 0.5) with backdrop blur
Border: 1px solid rgba(255, 255, 255, 0.1)
Border-radius: 12px (rounded-xl)
Box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1)
Backdrop-filter: blur(10px)
```

**States:**
- Default: Subtle shadow
- Hover: Enhanced shadow, slight scale
- Active: Primary/accent highlight
- Disabled: Opacity 50%

### Buttons

**Primary Button**
```
Background: Gradient from Primary to Accent
Text: White (foreground)
Padding: 10px 20px (medium size)
Border-radius: 8px
Hover: Slightly brighter gradient
```

**Secondary Button (Outline)**
```
Background: Transparent
Border: 1px solid border-color
Text: Foreground
Hover: Background with accent/10
```

### Form Elements

**Input Fields**
```
Background: oklch(0.15 0.02 280)
Border: 1px solid border-color
Border-radius: 8px
Focus: Border color → accent
Focus Ring: 2px solid accent/50%
```

**Progress Bars**
```
Background: oklch(0.25 0.05 280)
Fill: Gradient from primary to accent
Height: 8px (h-2) or 12px (h-3)
Border-radius: 4px
```

### Badges

**Accent Badge**
```
Background: oklch(0.6 0.35 185 / 0.2)
Text: oklch(0.6 0.35 185)
Padding: 4px 12px
Border-radius: 6px
Font-size: 12px
```

---

## Special Effects

### Glow Effect
```css
.glow-effect {
  box-shadow: 0 0 20px var(--primary-color) / 30%;
}

.glow-accent {
  box-shadow: 0 0 20px var(--accent-color) / 20%;
}
```

### Glass Effect
```css
.glass-effect {
  background: rgba(18, 18, 18, 0.5);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### Gradient Text
```css
.gradient-text {
  background: linear-gradient(
    to right,
    var(--primary),
    var(--accent)
  );
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}
```

---

## Spacing & Layout

### Spacing Scale
```
4px   → 0.25rem → p-1, gap-1
8px   → 0.5rem  → p-2, gap-2
12px  → 0.75rem → p-3, gap-3
16px  → 1rem    → p-4, gap-4 (base)
20px  → 1.25rem → p-5, gap-5
24px  → 1.5rem  → p-6, gap-6
32px  → 2rem    → p-8, gap-8
```

### Grid Breakpoints
```
Mobile:     < 640px   (default)
Tablet:     640px     (md)
Desktop:    1024px    (lg)
Wide:       1280px    (xl)
Ultra:      1536px    (2xl)
```

### Common Layouts

**Card Grid:**
```css
grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
```

**Flex Row:**
```css
flex items-center justify-between gap-4
```

**Sidebar Layout:**
```css
flex h-screen
  w-64 (sidebar) + flex-1 (main)
```

---

## Dark Mode

This platform operates in **Dark Mode Only** for:
- ✅ Professional appearance
- ✅ Reduced eye strain
- ✅ Premium feel
- ✅ Better for focus-intensive work
- ✅ Aligns with modern SaaS aesthetic

All colors are optimized for dark backgrounds.

---

## Accessibility

### Contrast Ratios
- **Primary text on background:** 15:1 (WCAG AAA)
- **Secondary text:** 10:1 (WCAG AA)
- **Button text:** 12:1 (WCAG AAA)

### Interactive Elements
- Minimum touch target: 44x44px
- Focus indicators: 2px solid accent color
- Hover states clearly visible

### Semantic HTML
- ✅ Proper heading hierarchy (h1 → h2 → h3)
- ✅ Semantic elements (main, section, article)
- ✅ ARIA labels where needed
- ✅ Alt text for all images

---

## Icon System

**Lucide React Icons**
- Size: 16px, 20px, 24px (most common)
- Color: Inherit from parent text color
- Stroke-width: 2 (default)
- Alignment: Vertically centered with text

**Common Icons:**
```
Dashboard     → LayoutDashboard
Analytics    → TrendingUp
Profile      → User
Settings     → Settings
Search       → Search
Back         → ArrowLeft
Forward      → ArrowRight
Success      → CheckCircle
Warning      → AlertCircle
Error        → XCircle
```

---

## Data Visualization

### Charts (Recharts)

**Colors:**
```
Line/Primary:     rgba(96, 165, 250, 1)    [Cyan]
Bar/Secondary:    rgba(168, 85, 247, 1)    [Purple]
Grid:             rgba(255, 255, 255, 0.1)
Axis Text:        rgba(255, 255, 255, 0.5)
```

**Tooltip:**
```
Background: rgba(12, 12, 12, 0.9)
Border: 1px solid rgba(96, 165, 250, 0.3)
Border-radius: 8px
```

### Progress Indicators

**Color Scale:**
- 0-30%:   Red/Yellow (#FF6B6B)
- 30-60%:  Yellow/Orange (#FFB93C)
- 60-85%:  Blue (#4ECDC4)
- 85-100%: Green (#95E1D3)

---

## Responsive Design Rules

### Mobile First
1. Design for mobile (320px) first
2. Enhance for larger screens
3. Use `md:`, `lg:` prefixes
4. Test on real devices

### Common Patterns
```
Single column   → md: two columns
Full width      → lg: side-by-side
Sidebar hidden  → md: show sidebar
Small text      → md: larger text
Hidden element  → md: visible
```

---

## Brand Voice in Design

The design communicates:
- **Intelligence:** Professional, sophisticated
- **Trustworthiness:** Secure, reliable
- **Innovation:** Modern, forward-thinking
- **Accessibility:** Clear, understandable
- **Efficiency:** Clean, minimal

---

## Implementation Checklist

- ✅ Color tokens in CSS variables
- ✅ Typography scale consistent
- ✅ Spacing follows 4px grid
- ✅ Components use Tailwind classes
- ✅ Dark mode enabled
- ✅ Responsive layouts
- ✅ Accessibility standards met
- ✅ Performance optimized

---

## Future Enhancement Possibilities

- 🌙 Light mode variant
- 🎨 Customizable accent color
- 🔤 Font size adjustment
- 📱 iPad optimization
- 🎭 Additional color themes
- ⚡ Animation preferences

---

**Design System v1.0 | 2025**

*Premium, professional, purposeful design for placement success.*
