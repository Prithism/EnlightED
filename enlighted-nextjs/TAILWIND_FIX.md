# Tailwind CSS Configuration Fix

## Problem
The `@theme` at-rule was showing as "Unknown at rule" in the editor because it's a Tailwind CSS v4 feature that isn't widely supported yet.

## Solution
Downgraded from Tailwind CSS v4 to v3.4.1 (stable version) and updated the configuration.

## Changes Made

### 1. Updated `globals.css`
**Before (Tailwind v4):**
```css
@import "tailwindcss";

@theme {
  --color-bg-light: #F8FAFC;
  /* ... */
}
```

**After (Tailwind v3):**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --color-bg-light: #F8FAFC;
    /* ... */
  }
}
```

### 2. Updated `postcss.config.mjs`
**Before:**
```js
plugins: {
  "@tailwindcss/postcss": {},
}
```

**After:**
```js
plugins: {
  tailwindcss: {},
  autoprefixer: {},
}
```

### 3. Created `tailwind.config.js`
Added proper Tailwind v3 configuration with:
- Custom colors (bg-light, bg-soft, dark-section, etc.)
- Custom font family (Inter)
- Custom border radius (standard: 20px, large: 28px)
- Content paths for components and app directories

### 4. Updated Dependencies
```bash
npm uninstall tailwindcss @tailwindcss/postcss
npm install -D tailwindcss@3.4.1 postcss@8.4.35 autoprefixer@10.4.17
```

## Result
✅ No more "Unknown at rule" errors
✅ Full Tailwind CSS support
✅ All custom colors and utilities working
✅ Better editor IntelliSense support
✅ More stable and widely supported version

## Verification
The dev server is running successfully at http://localhost:3000 with all styles working correctly.
