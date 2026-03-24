# Enlighted - Premium SaaS Education Platform (Next.js)

A modern, premium SaaS website built with Next.js 16, Tailwind CSS v4, and Framer Motion.

## Features

- 🎨 Modern design inspired by Apple, Linear, and Stripe
- ✨ Smooth animations with Framer Motion
- 🎯 Fully responsive layout
- 🌈 Beautiful gradient accents
- 💎 Glassmorphism effects
- 🚀 Production-ready Next.js App Router
- ⚡ Server-side rendering for optimal performance
- 🔍 SEO optimized with metadata

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- Framer Motion
- Lucide React (icons)

## Getting Started

1. Navigate to the project directory:
```bash
cd enlighted-nextjs
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
enlighted-nextjs/
├── app/
│   ├── layout.js          # Root layout with metadata
│   ├── page.js            # Home page
│   └── globals.css        # Global styles with Tailwind
├── components/
│   ├── Navbar.jsx         # Sticky navigation bar
│   ├── Hero.jsx           # Hero section with animated background
│   ├── Stats.jsx          # Statistics showcase
│   ├── FeatureSplit.jsx   # Feature split layout
│   ├── FeaturesGrid.jsx   # Features grid with cards
│   ├── QuizSection.jsx    # Smart quizzes section
│   ├── StudentParent.jsx  # Student vs Parent features
│   ├── AISection.jsx      # AI doubt resolution
│   ├── Benefits.jsx       # Benefits pills (dark section)
│   ├── Testimonials.jsx   # Testimonial cards
│   ├── Values.jsx         # Core values (dark section)
│   ├── Team.jsx           # Team member cards
│   ├── Mission.jsx        # Mission statement
│   ├── AboutHero.jsx      # About hero section
│   ├── AboutText.jsx      # About text content
│   ├── Footer.jsx         # Footer with links
│   └── FloatingNav.jsx    # Floating bottom navigation
├── public/                # Static assets
├── next.config.mjs        # Next.js configuration
└── postcss.config.mjs     # PostCSS configuration

## Design System

### Colors
- Background Light: #F8FAFC
- Background Soft: #F1F5F9
- Dark Section: #020617
- Primary Gradient: linear-gradient(90deg, #2563EB, #14B8A6)
- Secondary Gradient: linear-gradient(90deg, #22D3EE, #6366F1)

### Typography
- Font: Inter
- Hero: 80-96px
- Section Title: 40-56px
- Body: 16-18px

### Spacing
- 8pt grid system
- Standard radius: 20px
- Large radius: 28px
- Pills: 999px

## Key Differences from React Version

- Uses Next.js App Router for better performance
- Server-side rendering for improved SEO
- Automatic code splitting
- Image optimization with next/image (can be added)
- All interactive components use 'use client' directive
- Tailwind CSS v4 with @theme configuration

## Deployment

This Next.js app can be deployed to:
- Vercel (recommended)
- Netlify
- AWS Amplify
- Any Node.js hosting platform

## License

MIT
