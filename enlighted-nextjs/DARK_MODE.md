# Dark Mode Implementation

## Overview
The application now supports light and dark mode with a toggle button in the navbar.

## Features
- 🌙 Toggle button in the top navbar (Moon/Sun icon)
- 💾 Persists user preference in localStorage
- 🎨 Smooth transitions between themes
- 🎯 Comprehensive dark mode styling across all components

## How It Works

### Theme Context
- Located in `contexts/ThemeContext.js`
- Provides `theme` state and `toggleTheme` function
- Automatically saves preference to localStorage
- Applies `dark` class to document root

### Usage in Components
```jsx
import { useTheme } from '@/contexts/ThemeContext';

const MyComponent = () => {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <div className="bg-white dark:bg-gray-900">
      {/* Your content */}
    </div>
  );
};
```

### Tailwind Configuration
- Dark mode enabled with `darkMode: 'class'` in `tailwind.config.js`
- Custom color variables defined in `globals.css`
- Automatic theme switching via class toggle

## Styled Components
The following components have been updated with dark mode support:
- ✅ Navbar
- ✅ Hero
- ✅ Stats
- ✅ FeaturesGrid
- ✅ Testimonials
- ✅ Footer (already dark by default)
- ✅ FloatingNav

## Color Scheme

### Light Mode
- Background: `#F8FAFC` (bg-light)
- Text: `#0B0F19` (text-primary)
- Secondary: `#64748B` (text-secondary)

### Dark Mode
- Background: `#0F172A` (gray-900)
- Text: `#F1F5F9` (light gray)
- Secondary: `#94A3B8` (gray-400)

## Adding Dark Mode to New Components
Simply add Tailwind's `dark:` prefix to classes:

```jsx
<div className="bg-white dark:bg-gray-900 text-black dark:text-white">
  Content
</div>
```

## Browser Support
Works in all modern browsers that support:
- CSS custom properties
- localStorage API
- classList API
