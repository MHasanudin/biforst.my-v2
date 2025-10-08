# Biforst Logo Implementation

## Logo Components

### 1. BiforstLogo Component

**Location**: `/components/ui/biforst-logo.tsx`

**Features**:

- SVG-based logo untuk crisp rendering di semua ukuran
- Responsive dengan customizable width/height
- Tailwind CSS classes untuk theming
- Represents cold chain logistics dengan:
  - Container shape (main business)
  - Cooling lines (reefer containers)
  - Temperature indicators (cold chain)
  - Door handle (logistics detail)
  - Corner accents (transport)

**Usage**:

```tsx
import { BiforstLogo } from '@/components/ui/biforst-logo'

;<BiforstLogo className="h-8 w-8" width={32} height={32} />
```

### 2. BiforstTextLogo Component

**Alternative text-based logo untuk smaller screens**

**Usage**:

```tsx
import { BiforstTextLogo } from '@/components/ui/biforst-logo'

;<BiforstTextLogo className="text-2xl" />
```

## Logo Design Elements

### Color Scheme

- **Primary**: Container body (Navy blue - brand color)
- **Accent**: Cold indicators & details (Ice blue - cold chain)
- **Background**: Temperature dots (White/Light)

### Symbolism

1. **Container Shape**: Represents the core business of container rental
2. **Vertical Lines**: Cooling elements of reefer containers
3. **Central Circle**: Cold chain hub/monitoring
4. **Temperature Dots**: Precise temperature control
5. **Door Handle**: Logistics and accessibility
6. **Corner Accents**: Transport and movement

## Implementation

### Header Integration

**File**: `/components/biforst/header.tsx`

**Changes Made**:

- Replaced placeholder div dengan BiforstLogo component
- Updated spacing dan sizing (gap-3, h-8 w-8)
- Enhanced branding dengan accent color pada text
- Added logo to mobile navigation untuk consistency

### Favicon Integration

**File**: `/public/favicon.svg`

- SVG favicon untuk modern browsers
- Matches the logo design
- Updated metadata di `app/layout.tsx`

## Brand Guidelines

### Logo Usage

- **Minimum size**: 24x24px untuk readability
- **Recommended sizes**:
  - Header: 32x32px (h-8 w-8)
  - Mobile nav: 24x24px (h-6 w-6)
  - Favicon: 32x32px

### Color Variations

- **Light theme**: Primary navy, accent blue
- **Dark theme**: Components automatically adapt via Tailwind classes

### Typography Pairing

- Logo pairs dengan "Biforst" text
- Accent color pada first letter "B"
- Font: Geist Sans (brand consistency)

## Technical Benefits

1. **Scalable**: SVG format untuk crisp rendering
2. **Themeable**: Uses Tailwind CSS variables
3. **Accessible**: Proper ARIA labels dan semantic markup
4. **Performance**: Inline SVG - no additional HTTP requests
5. **Responsive**: Adapts to different screen sizes

## Brand Recognition

The logo communicates:

- **Professional logistics** (container shape)
- **Cold chain expertise** (cooling elements)
- **Technology focus** (precise indicators)
- **Reliability** (solid construction)
- **Innovation** (modern design)

Perfect untuk Biforst's positioning sebagai "Smart Reefer Container Rental & Cold Chain Logistics" company.
