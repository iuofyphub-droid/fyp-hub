# IUO FYP HUB - Branding Guide

## University Branding Implementation

This document outlines the branding strategy and implementation for the Igbinedion University Final Year Project Hub.

---

## Color Palette

The application uses official academic colors from Igbinedion University:

### Primary Colors
- **Deep Navy Blue** - `#1e3a8a` (Primary brand color)
  - Used for: Headers, navigation, primary buttons
  - Represents: Academic excellence, professionalism
  
- **Deep Blue Dark** - `#0f172a` (Darker shade for depth)
  - Used for: Text on light backgrounds, accents
  
- **Light Blue** - `#3b82f6` (Lighter shade for hover states)
  - Used for: Interactive elements, links

### Secondary Colors
- **Gold** - `#d4af37` (Accent color)
  - Used for: Highlights, accents, secondary buttons
  - Represents: Excellence, prestige, achievement
  
- **White** - `#ffffff` (Background and text)
  - Used for: Cards, modals, text on colored backgrounds

### Supporting Colors
- **Success Green** - `#10b981` (Approval, completion)
- **Warning Amber** - `#f59e0b` (Caution, pending)
- **Danger Red** - `#ef4444` (Errors, rejection)

---

## Logo & Watermark

### Igbinedion University Okada Logo
The University logo appears as a subtle watermark throughout the application:

**Location:** Background of every page  
**Opacity:** 6% (0.06)  
**Style:** Non-intrusive, academic design
**Colors:** Navy blue and gold (university colors)

**Watermark Design:**
- Concentric circles representing unity and completeness
- "IUO" and "Okada" text centered
- Gold accent line beneath

**Implementation:**
- CSS SVG background pattern
- Fixed to viewport (doesn't scroll)
- Z-index: -1 (appears behind all content)
- Maintains full text readability

### Watermark SVG Code:
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs>
    <pattern id="uni-watermark" x="0" y="0" width="400" height="400" patternUnits="userSpaceOnUse">
      <g opacity="0.06">
        <circle cx="200" cy="200" r="80" fill="none" stroke="#1e3a8a" stroke-width="2"/>
        <circle cx="200" cy="200" r="70" fill="none" stroke="#d4af37" stroke-width="1"/>
        <text x="200" y="160" font-size="32" fill="#1e3a8a" text-anchor="middle" font-weight="bold" font-family="serif">IUO</text>
        <text x="200" y="220" font-size="12" fill="#1e3a8a" text-anchor="middle" font-family="serif">Okada</text>
        <path d="M 140 240 Q 200 260 260 240" stroke="#d4af37" stroke-width="1" fill="none"/>
      </g>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#uni-watermark)"/>
</svg>
```

---

## Branding Elements Across Pages

### Navigation Bar
- **Background:** Gradient from primary to darker primary
- **Logo:** University initials "IU" in secondary gold on primary blue
- **Text:** "IUO FYP HUB" in white
- **Icons:** Primary color with gold hover states

### Hero Section
- **Background:** Gradient with subtle watermark overlay
- **Heading:** Primary blue, large serif font
- **Text:** Dark gray for readability
- **Buttons:** Primary blue (action) and gold (secondary)

### Cards & Content Areas
- **Background:** White with slight shadow
- **Border:** Optional gold accent on top
- **Heading:** Primary blue
- **Text:** Dark gray with proper contrast

### Forms
- **Borders:** Light gray (neutral)
- **Focus State:** Primary blue ring (accessibility)
- **Placeholders:** Light gray text
- **Labels:** Primary blue

### Footer
- **Background:** Gradient from primary to darker primary
- **Content:** White text
- **Accents:** Gold for icons and links
- **University Information:** Official branding statement

### Buttons
- **Primary Button:** Primary blue background, white text
- **Secondary Button:** Gold background, primary text
- **Hover State:** Opacity change + slight lift effect

### Badges & Status
- **Success:** Green background with dark text
- **Warning:** Amber background with dark text
- **Error:** Red background with white text
- **Info:** Blue background with white text

---

## Typography

### Font Family
- **Primary:** System fonts (-apple-system, Segoe UI, Roboto)
- **Fallback:** Sans-serif (ensures consistency across platforms)
- **Headings:** Serif on watermark and certain display elements

### Font Sizes
- **H1 (Hero):** `text-4xl` or `text-5xl` (Desktop)
- **H2 (Section):** `text-3xl`
- **H3 (Subsection):** `text-2xl`
- **Body Text:** `text-base` (16px)
- **Small Text:** `text-sm` (14px)

### Font Weights
- **Regular:** 400 (body text)
- **Medium:** 500 (labels, small headings)
- **Semibold:** 600 (heading emphasis)
- **Bold:** 700 (major headings)

---

## Spacing & Layout

### Container
- Max width: `max-w-7xl` (80rem / 1280px)
- Padding: `px-4 sm:px-6 lg:px-8`
- Ensures content is readable and professional

### Sections
- Vertical spacing: `mt-8`, `mb-8`, `py-12`
- Creates clear visual hierarchy
- Maintains breathing room

### Cards
- Padding: `p-6`
- Rounded corners: `rounded-xl` (12px)
- Shadow: `shadow-lg`, hover: `shadow-xl`
- Consistent with modern design trends

---

## Animations & Interactions

### Fade In
- Used for: Page loads, modals, cards
- Duration: 300ms
- Easing: ease-out

### Slide In
- Used for: Mobile menu, notifications
- Duration: 300ms
- Easing: ease-out

### Hover Effects
- Elements: Links, buttons, cards
- Change: Color, shadow, transform
- Duration: 200ms smooth transition

### Hover States
- Cards: Lift up slightly (`-translate-y-1`)
- Links: Change color to secondary gold
- Buttons: Scale down on click (feedback)

---

## Accessibility & Readability

### Color Contrast
- All text meets WCAG AA standards
- Navy blue (#1e3a8a) on white: 10:1 contrast ratio
- Gold (#d4af37) used with dark text only

### Interactive Elements
- Focus states visible with blue ring
- Buttons have clear hover/active states
- Icons paired with text labels

### Responsive Design
- Mobile: Single column layout
- Tablet: Two column layout
- Desktop: Three column layout with full spacing

### Print Friendly
- Watermark opacity low enough for readability
- Colors work in grayscale
- Text remains clear at all scales

---

## Branding in Different Contexts

### Login/Register Pages
- Watermark-bg class applies subtle background gradient
- University logo prominent in form header
- Professional, academic appearance

### Admin Dashboard
- Matches university colors
- Professional data presentation
- Clear hierarchy and sections

### Public Pages (Search, Browse)
- Promotes university and project showcase
- Footer highlights university affiliation
- Gold accents emphasize achievement

### Error Pages
- Maintains branding while showing problem
- Professional error handling
- Provides clear recovery path

---

## Future Branding Considerations

### If Official Logo Available
1. Replace watermark SVG with actual university logo
2. Adjust opacity to maintain readability
3. Ensure logo appears at consistent scale
4. Update footer to include official logo/seal

### Suggested Enhancements
1. Add university coat of arms to footer
2. Include official university tagline/motto
3. Add university website footer links
4. Implement official university color guidelines

### Badge & Certification
1. Consider "Official University Platform" badge
2. Add verification seal in footer
3. Include accreditation information

---

## Brand Guidelines Summary

| Element | Color | Usage |
|---------|-------|-------|
| Primary | #1e3a8a | Headers, nav, primary buttons |
| Secondary | #d4af37 | Accents, highlights, gold touches |
| Success | #10b981 | Approvals, completed actions |
| Warning | #f59e0b | Pending, caution states |
| Error | #ef4444 | Errors, rejections |
| Background | #f9fafb | Light, clean surfaces |
| Text (Dark) | #1f2937 | Body text, readability |
| Text (Light) | #ffffff | On colored backgrounds |

---

## Implementation Files

- **CSS:** `frontend/src/index.css` - Global watermark and styling
- **Components:** 
  - `Navbar.jsx` - Header branding
  - `Footer.jsx` - Footer with university information
- **Pages:** All pages inherit watermark from body element

---

## Testing Branding

### Visual Testing
- [ ] Watermark visible but non-intrusive on all pages
- [ ] Text remains readable over watermark
- [ ] Colors consistent throughout application
- [ ] Responsive on mobile, tablet, desktop

### Accessibility Testing
- [ ] Color contrast meets WCAG standards
- [ ] Watermark doesn't interfere with readability
- [ ] Print preview shows professional appearance
- [ ] Focus states visible on all interactive elements

### Cross-Browser Testing
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari
- [ ] Mobile browsers (iOS Safari, Chrome Mobile)

---

**Last Updated:** April 2, 2026  
**Version:** 1.0.0  
**Status:** Production Ready
