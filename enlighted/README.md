# Enlighted - Premium SaaS Education Platform

A modern, premium SaaS website built with React, Tailwind CSS, and Framer Motion.

## Features

- 🎨 Modern design inspired by Apple, Linear, and Stripe
- ✨ Smooth animations with Framer Motion
- 🎯 Fully responsive layout
- 🌈 Beautiful gradient accents
- 💎 Glassmorphism effects
- 🚀 Production-ready code

## Tech Stack

- React (JavaScript)
- Tailwind CSS
- Framer Motion
- Lucide React (icons)

## Getting Started

1. Navigate to the project directory:
```bash
cd enlighted
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky navigation bar
│   ├── Hero.jsx            # Hero section with animated background
│   ├── Stats.jsx           # Statistics showcase
│   ├── FeatureSplit.jsx    # Feature split layout
│   ├── FeaturesGrid.jsx    # Features grid with cards
│   ├── QuizSection.jsx     # Smart quizzes section
│   ├── StudentParent.jsx   # Student vs Parent features
│   ├── AISection.jsx       # AI doubt resolution
│   ├── Benefits.jsx        # Benefits pills (dark section)
│   ├── Testimonials.jsx    # Testimonial cards
│   ├── Values.jsx          # Core values (dark section)
│   ├── Team.jsx            # Team member cards
│   ├── Mission.jsx         # Mission statement
│   ├── AboutHero.jsx       # About hero section
│   ├── AboutText.jsx       # About text content
│   ├── Footer.jsx          # Footer with links
│   └── FloatingNav.jsx     # Floating bottom navigation
├── App.js                  # Main app component
├── index.js               # Entry point
└── index.css              # Global styles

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

## Customization

All components are modular and easy to customize. Update colors in `tailwind.config.js` and `index.css`.

## License

MIT
