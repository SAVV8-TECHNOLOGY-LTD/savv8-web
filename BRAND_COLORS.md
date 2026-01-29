# Savv8 Brand Colors Guide

## 🎨 Color Palette - Malachite Green Design System

### Primary Colors

#### **Malachite Green** - Energy & Savings
- **HSL**: `150° 81% 51%`
- **RGB**: `rgb(28, 231, 131)`
- **Hex**: `#1CE783`
- **Usage**: Primary CTAs, headlines, success states, brand identity, focus rings
- **Represents**: Growth, prosperity, savings, freshness, energy

#### **White** - Clean & Modern
- **HSL**: `0° 0% 100%`
- **RGB**: `rgb(255, 255, 255)`
- **Hex**: `#FFFFFF`
- **Usage**: Backgrounds, cards, text on dark surfaces
- **Represents**: Cleanliness, trust, modernity, simplicity

#### **Woodsmoke** - Professional Dark
- **HSL**: `240° 11% 2%`
- **RGB**: `rgb(4, 4, 5)`
- **Hex**: `#040405`
- **Usage**: Primary text, text on green/white, dark mode backgrounds
- **Represents**: Professionalism, elegance, strong contrast, premium

### Secondary Colors

#### **Dark Malachite** - Hover States
- **HSL**: `150° 81% 44%`
- **Hex**: `#17c972`
- **Usage**: Hover states, gradient endpoints, pressed states

#### **Light Malachite** - Accents
- **HSL**: `150° 81% 62%`
- **Hex**: `#4DF09E`
- **Usage**: Gradients, accent highlights, lighter elements

#### **Very Light Green Tint** - Subtle Backgrounds
- **HSL**: `150° 100% 95%`
- **Hex**: `#E6FFF2`
- **Usage**: Section backgrounds, cards, subtle highlights

### Gradient Combinations

#### **Primary Gradient** - Malachite Flow
```css
background: linear-gradient(135deg, #17c972 0%, #1CE783 100%);
```
- Used for: Primary buttons, hero backgrounds, key features

#### **Accent Gradient** - Light Malachite Wave
```css
background: linear-gradient(135deg, #1CE783 0%, #4DF09E 100%);
```
- Used for: Accent highlights, savings indicators, success messages

#### **Hero Gradient** - Full Spectrum Green
```css
background: linear-gradient(135deg, #17c972 0%, #1CE783 50%, #4DF09E 100%);
```
- Used for: Hero sections, full-screen backgrounds

#### **Dark Gradient** - Woodsmoke Depth
```css
background: linear-gradient(135deg, #040405 0%, #1a1a1a 100%);
```
- Used for: Dark sections, footer, dark mode elements

---

## 📱 Usage in Mobile App (React Native)

Import colors from constants:
```typescript
import { Colors, Gradients } from '../constants';

// Usage
backgroundColor: Colors.primary     // #1CE783
color: Colors.foreground           // #040405
borderColor: Colors.primaryDark    // #17c972
```

---

## 🌐 Usage in Web App (Tailwind CSS)

### Via CSS Variables
```css
--primary: 150 81% 51%;           /* Malachite green */
--primary-foreground: 240 11% 2%; /* Woodsmoke text */
```

### Via Tailwind Classes
```jsx
<button className="bg-primary text-primary-foreground">Save</button>
<div className="text-primary">Malachite text</div>
<div className="border-primary">Malachite border</div>
```

### Direct Hex Values
```jsx
<div className="bg-[#1CE783]">Malachite background</div>
<div className="hover:bg-[#17c972]">Hover dark malachite</div>
<div className="border-[#1CE783]/20">Semi-transparent border</div>
```

---

## 🎭 Shadow Effects

Brand-colored shadows for depth and glow:
```css
--shadow-sm: 0 2px 8px hsl(150 81% 51% / 0.08);
--shadow-md: 0 4px 16px hsl(150 81% 51% / 0.12);
--shadow-lg: 0 8px 32px hsl(150 81% 51% / 0.16);
--shadow-glow: 0 0 40px hsl(150 81% 51% / 0.35), 0 0 80px hsl(150 81% 62% / 0.2);
--shadow-accent: 0 8px 32px hsl(150 81% 51% / 0.25);
```

---

## 🧠 Color Psychology

| Color | Meaning | Application |
|-------|---------|-------------|
| **Malachite Green** | Growth, prosperity, savings | Money-saving features, CTAs, success |
| **White** | Cleanliness, trust, simplicity | Backgrounds, content areas |
| **Woodsmoke** | Professionalism, elegance | Text, dark elements |

---

## ✅ Quick Reference

| Element | Light Mode | Dark Mode |
|---------|------------|-----------|
| Background | `#FFFFFF` | `#040405` |
| Text | `#040405` | Light green tint |
| Primary Button | `#1CE783` | `#1CE783` |
| Button Hover | `#17c972` | `#17c972` |
| Accent | `#4DF09E` | `#4DF09E` |
| Borders | `#e5e5e5` | Dark gray |
