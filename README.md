# Enlighted - AI-Powered Education Platform

![Enlighted](https://img.shields.io/badge/Next.js-16.2.1-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.4-blue?style=flat-square&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

Enlighted is a modern, AI-powered education platform designed to transform the learning experience for students, teachers, and parents. Built with Next.js and React, featuring a beautiful UI with dark mode support.

## ✨ Features

- 🎨 **Modern UI/UX** - Clean, responsive design with smooth animations
- 🌓 **Dark Mode** - Toggle between light and dark themes with persistent preferences
- 🧭 **Smart Navigation** - Floating navigation bar with smooth scrolling
- 📱 **Fully Responsive** - Optimized for all devices and screen sizes
- ⚡ **Performance** - Built with Next.js for optimal performance
- 🎯 **AI-Powered** - Intelligent learning tools and doubt resolution
- 📊 **Analytics** - Track progress with detailed insights
- 👥 **Collaborative** - Peer learning and mentorship features

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0 or yarn >= 1.22.0

### Installation

#### Next.js Version (Recommended)

```bash
cd enlighted-nextjs
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

#### React Version (Create React App)

```bash
cd enlighted
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## 📁 Project Structure

```
EnlightED/
├── enlighted-nextjs/          # Next.js implementation (recommended)
│   ├── app/                   # Next.js app directory
│   │   ├── globals.css       # Global styles with dark mode
│   │   ├── layout.js         # Root layout with theme provider
│   │   └── page.js           # Main page component
│   ├── components/           # React components
│   │   ├── Navbar.jsx        # Top navigation with theme toggle
│   │   ├── Hero.jsx          # Hero section
│   │   ├── FloatingNav.jsx   # Bottom floating navigation
│   │   └── ...               # Other components
│   ├── contexts/             # React contexts
│   │   └── ThemeContext.js   # Theme management
│   └── public/               # Static assets
├── enlighted/                # React (CRA) implementation
│   ├── src/
│   │   ├── components/       # React components
│   │   └── ...
│   └── public/
└── requirements.txt          # Project requirements
```

## 🎨 Key Components

### Navigation
- **Navbar** - Top navigation bar with logo, theme toggle, and auth buttons
- **FloatingNav** - Bottom floating navigation with smooth scroll to sections

### Sections
- **Hero** - Eye-catching hero section with animated icons
- **Stats** - Key statistics and achievements
- **Features** - Feature showcase with grid and split layouts
- **Testimonials** - User testimonials carousel
- **Team** - Meet the team section
- **About** - Company information and mission

### Theme System
- Light and dark mode support
- Persistent theme preference (localStorage)
- Smooth transitions between themes
- Comprehensive dark mode styling

## 🛠️ Built With

- **[Next.js 16.2.1](https://nextjs.org/)** - React framework
- **[React 19.2.4](https://react.dev/)** - UI library
- **[Tailwind CSS 3.4.1](https://tailwindcss.com/)** - Utility-first CSS
- **[Framer Motion 12.38.0](https://www.framer.com/motion/)** - Animation library
- **[Lucide React 1.6.0](https://lucide.dev/)** - Icon library

## 🌓 Dark Mode

The application features a complete dark mode implementation:

- Toggle button in the navbar (Moon/Sun icon)
- Automatic theme persistence
- Smooth color transitions
- Optimized color schemes for both modes

See [DARK_MODE.md](enlighted-nextjs/DARK_MODE.md) for detailed documentation.

## 📦 Available Scripts

### Next.js Version

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### React Version

```bash
npm start        # Start development server
npm run build    # Build for production
npm test         # Run tests
```

## 🚀 Deployment

### Vercel (Recommended for Next.js)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Prithism/EnlightED)

1. Push your code to GitHub
2. Import your repository to Vercel
3. Vercel will automatically detect Next.js and deploy

### Other Platforms

- **Netlify** - Supports both Next.js and React
- **AWS Amplify** - Full-stack deployment
- **GitHub Pages** - For static React build

## 🎯 Features Overview

### For Students
- Interactive learning modules
- AI-powered doubt resolution
- Gamified progress tracking
- Peer collaboration tools
- Personalized study plans

### For Parents
- Real-time progress monitoring
- Detailed performance reports
- Direct teacher communication
- Attendance tracking
- Learning milestone alerts

### For Teachers
- AI-powered teaching tools
- Student analytics dashboard
- Automated grading assistance
- Curriculum management
- Parent communication portal

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Team

- **Dr. Alexandra Martinez** - Chief Education Officer
- **James Chen** - Head of AI Research

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Contact

Project Link: [https://github.com/Prithism/EnlightED](https://github.com/Prithism/EnlightED)

## 🙏 Acknowledgments

- Design inspiration from modern education platforms
- Icons by [Lucide](https://lucide.dev/)
- Fonts by [Google Fonts](https://fonts.google.com/)
- Images from [Unsplash](https://unsplash.com/) and [Pravatar](https://pravatar.cc/)

---

Made with ❤️ by the Enlighted Team
