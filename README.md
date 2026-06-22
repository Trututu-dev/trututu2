# TRUTUTU Studio Website

Premium product studio website built with Next.js 15, Three.js, GSAP, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Tech Stack

- **Next.js 15** — App Router, React Server Components
- **Three.js + React Three Fiber** — All 3D scenes
- **GSAP + ScrollTrigger** — Scroll-driven animations
- **Framer Motion** — UI transitions and micro-interactions
- **Lenis** — Smooth scrolling
- **Tailwind CSS** — Utility styling
- **TypeScript** — Full type safety

## Project Structure

```
src/
├── app/              # Next.js App Router
│   ├── layout.tsx    # Root layout with fonts, metadata
│   └── page.tsx      # Home page — composes all scenes
├── components/
│   ├── 3d/           # Three.js canvas helpers
│   ├── sections/     # Page sections (scenes)
│   │   ├── HeroScene.tsx          # Scene 1 — Merging spheres hero
│   │   ├── CapabilitiesUniverse.tsx # Scene 2 — Service islands
│   │   ├── ProjectGallery.tsx     # Scene 3 — Project portals
│   │   ├── ProcessPath.tsx        # Scene 4 — How we work
│   │   ├── AIEngine.tsx           # Scene 5 — Neural network
│   │   ├── Testimonials.tsx       # Social proof
│   │   └── FinalCTA.tsx           # Scene 6 — Closing CTA
│   ├── layout/       # Navigation, Footer, SmoothScroll
│   └── ui/           # Reusable UI components
├── lib/
│   ├── cms/          # CMS data layer (JSON files)
│   │   ├── projects.json     ← EDIT TO UPDATE PROJECTS
│   │   ├── services.json     ← EDIT TO UPDATE SERVICES
│   │   ├── testimonials.json ← EDIT TO UPDATE TESTIMONIALS
│   │   └── team.json         ← EDIT TO UPDATE TEAM
│   ├── hooks/        # Custom React hooks
│   └── utils/        # Utility functions
├── styles/
│   └── globals.css   # Global styles, CSS variables
└── types/
    └── cms.ts        # TypeScript types for CMS data
```

## 📝 Editing Content (No Code Required)

All content is stored in JSON files in `src/lib/cms/`. Edit these files to update the website:

### Projects (`src/lib/cms/projects.json`)
```json
{
  "id": "unique-id",
  "title": "Project Name",
  "category": "SaaS",
  "description": "Short description",
  "challenge": "What problem did you solve?",
  "solution": "How did you solve it?",
  "results": ["Metric 1", "Metric 2", "Metric 3"],
  "image": "/projects/filename.jpg",
  "color": "#FF4400",
  "tags": ["SaaS", "AI"],
  "year": "2024"
}
```

### Services (`src/lib/cms/services.json`)
Edit service titles, descriptions, and features.

### Testimonials (`src/lib/cms/testimonials.json`)
Edit client quotes, names, roles, and companies.

### Team (`src/lib/cms/team.json`)
Edit team member profiles and social links.

## 🎨 Design Tokens

Colors are in `src/styles/globals.css` as CSS variables:
```css
--orange: #FF4400;
--blue: #1677FF;
--blue-accent: #2F7BFF;
--bg: #050505;
```

## Performance

- Canvas `dpr={[1, 1.5]}` — capped pixel ratio for mobile
- `powerPreference: 'high-performance'` on main hero canvas
- Dynamic imports for heavy Three.js components
- `once: true` on Intersection Observers to prevent re-triggering
- Tailwind purge removes unused CSS

## Deployment

```bash
npm run build
npm start
```

Recommended: Vercel with `vercel deploy`

## Environment Variables

No environment variables required for the base setup.
For a headless CMS integration (Sanity, Contentful), add:
```
NEXT_PUBLIC_SANITY_PROJECT_ID=xxx
NEXT_PUBLIC_SANITY_DATASET=production
```
