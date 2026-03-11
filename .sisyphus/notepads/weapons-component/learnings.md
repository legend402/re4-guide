# Weapons Component Learnings

## Design System Patterns Used

### Color Tokens
- Primary background: `bg-bg-primary` (#0F0F23)
- Secondary background: `bg-bg-secondary` (#1A1A2E)
- Gold accent: `text-accent-gold` (#D4AF37)
- Gold accent light: `text-accent-gold-light` (#F59E0B)
- Green accent: `text-accent-green` (#2D5A4A)
- Green accent light: `text-accent-green-light` (#22C55E)
- Text levels: `text-text-primary`, `text-text-secondary`, `text-text-muted`

### Typography
- Headings: `font-display` (Russo One)
- Body: `font-body` (Chakra Petch)
- Sizes used: text-xl (19px), text-4xl (36px), text-5xl (48px)

### Component Patterns
- Cards: `bg-bg-secondary rounded-xl border border-accent-gold/10`
- Hover effects: `hover:shadow-2xl hover:shadow-accent-gold/10 transition-all duration-300`
- Filter buttons: Active state uses `bg-accent-gold text-bg-primary`, inactive uses outlined style
- Grid layouts: Responsive with `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`

### Spacing
- Card padding: `p-5` (20px)
- Section padding: `py-8 px-4 md:px-8` (vertical: 32px, horizontal: 16px-32px)
- Gap spacing: `gap-2` (8px), `gap-4` (16px), `gap-6` (24px)

## Key Implementation Details

### Stat Bar System
1. **Color Coding**:
   - ≥1.5: Gold (`bg-accent-gold`)
   - ≥1.0: Green (`bg-accent-green`)
   - ≥0.8: Blue (`bg-blue-400`)
   - <0.8: Gray (`bg-gray-400`)

2. **Width Calculation**:
   - Normalized stat from 0.5-3.0 range
   - Formula: `(normalized / 3.0) * 100%`
   - Animated with CSS transition

### Upgrade Progress Indicators
- Visual representation with up to 5 levels
- First 3 levels filled with gold, rest with gray
- 4th level highlighted with gold ring

### Type Color Map
```javascript
{
  handgun: 'bg-blue-500/20 text-blue-400',
  shotgun: 'bg-orange-500/20 text-orange-400',
  rifle: 'bg-green-500/20 text-green-400',
  smg: 'bg-purple-500/20 text-purple-400',
  magnum: 'bg-red-500/20 text-red-400',
  melee: 'bg-yellow-500/20 text-yellow-400',
  special: 'bg-pink-500/20 text-pink-400'
}
```

## Responsive Design
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3 columns
- Large screens: 4 columns

## Animations
- Smooth transitions on all interactive elements (0.2s ease)
- Stat bars animate on render (0.5s ease-out)
- Expand/collapse rotation (rotate-180 class)

## Import Structure
```javascript
import { weapons } from '../data/weapons.js'
import { weaponTypes } from '../data/weapons.js'
```

## Computed Properties Used
1. `filteredWeapons` - Filters by selected type or shows all
2. `uniqueTypes` - Gets all unique weapon types for filters

## Methods Used
1. `toggleExpand(weaponId)` - Handles card expansion
2. `getTypeColorClass(type)` - Returns color class for weapon type
3. `getStatBarColor(stat)` - Returns color based on stat value
4. `getStatBarWidth(stat)` - Returns percentage for bar width
