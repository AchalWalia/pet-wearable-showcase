# Progress.md — Smart Pet Wearable Showcase Site

## Tech Stack

- **Framework:** Next.js 16 with App Router
- **Styling:** Tailwind CSS v4
- **Components:** shadcn/ui structure
- **Animations:** Framer Motion (scroll fade-in + carousel transitions)
- **Icons:** Lucide React
- **Fonts:** Archivo (primary), Fraunces (display/serif)
- **Theme:** Light warm pastel (Terracotta, Marigold, Sage, Sky)

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Warm pastel color tokens
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Main page with all sections
├── components/
│   ├── ui/
│   │   ├── button.tsx                  # Pill button component
│   │   ├── fade-in.tsx                 # Scroll animation wrapper
│   │   ├── hero-section-shadcnui.tsx   # Hero section
│   │   └── image-placeholder.tsx       # Image placeholder component
│   └── sections/
│       ├── problem.tsx                 # User pain points section
│       ├── whoop-of-pets.tsx           # Product features section
│       ├── claude-journey.tsx          # 4-step horizontal carousel
│       └── footer.tsx                  # Footer with LinkedIn CTA
└── lib/
    └── utils.ts         # cn() utility function
```

## Images Collected

| Image | File | Section |
|-------|------|---------|
| Hero - Auliya with device | `/public/images/hero-auliya.jpg` | Hero |
| Hardware internals | `/public/images/hardware-internals.jpg` | Whoop of Pets |
| App Activity screen | `/public/images/app-activity.png` | Whoop of Pets (large, portrait) |

## Sections Implemented

### 1. Hero Section
- **Heading:** "Physical Intelligence for your Dog"
- **Subheadline:** "From idea to working prototype with Claude" (gradient highlighted)
- **Description:** Meet Auliya. He wears a collar...
- **Stats:** "24/7 Monitoring" + "Proactive Health Insights"
- **CTAs:** "See the Data" + "How Claude Made It Possible"
- **Visual:** Photo of Auliya with device

### 2. Problem Section
- **Heading:** "Every signal matters..."
- **Content:** Two user quotes in colored cards
- **Animation:** Fade in on scroll

### 3. Whoop of Pets Section
- **Heading:** "The Whoop for Pets"
- **Content:** Hardware + app screenshots
- **Features:** 4 insight cards (Sleeping, Walking, Low Activity, Scratching)
- **Layout:** App screenshot displayed large in portrait
- **Animation:** Staggered fade in on scroll

### 4. Claude Journey Section (REDESIGNED)
- **Heading:** "How Claude made this possible..."
- **Design:** Horizontal carousel matching Hoomanely reference
- **Features:**
  - Numbered step indicators (1-4) at top with progress line
  - Horizontal scrolling cards with peek effect
  - Large image area at top of each card
  - Step label + title + description below
  - Auto-scroll every 5 seconds
  - Arrow navigation (left/right)
  - Active card larger/brighter, others faded
- **Steps:**
  1. Hardware Selection
  2. Assembly & Soldering
  3. ML Model Training
  4. Cloud + App

### 5. Footer
- Gradient divider bar
- "Built by a regular Claude user"
- "Know more about me" → LinkedIn CTA

## Design Decisions

| Decision | Rationale |
|----------|-----------|
| Warm pastel palette | Friendly, approachable pet product aesthetic |
| Horizontal card carousel | Matches Hoomanely reference, better for showcasing steps |
| Numbered indicators with progress line | Clear visual progress through the 4 steps |
| Auto-scroll with pause on hover | Engages judges while allowing manual control |
| Large portrait app screenshot | User requested prominence for the app |

## Dev Server

```bash
npm run dev -- -p 3001
```

Access at: **http://localhost:3001**

## Assets Still Needed

| Section | Asset |
|---------|-------|
| Claude Journey Card 1 | Photo of hardware components |
| Claude Journey Card 1 | Claude conversation screenshot |
| Claude Journey Card 2 | Photo of soldered board |
| Claude Journey Card 2 | Claude conversation screenshot |
| Claude Journey Card 3 | Edge Impulse accuracy screenshot |
| Claude Journey Card 3 | Claude conversation screenshot |
| Claude Journey Card 4 | App screenshot |
| Claude Journey Card 4 | Claude conversation screenshot |
| Footer | LinkedIn URL |

## Deployment (For Later)

1. Push to GitHub
2. Connect to Vercel (recommended for Next.js)
3. Add images to `/public/images/`
4. Deploy

## Next Steps

1. User sharing images for 4 Claude Journey cards
2. Replace image placeholders with actual photos
3. Add LinkedIn URL to footer
4. Final review and deploy
