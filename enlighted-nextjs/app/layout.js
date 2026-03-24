import './globals.css';
import { ThemeProvider } from '@/contexts/ThemeContext';

export const metadata = {
  title: 'Enlighted - Empowering Minds Through Intelligent Learning',
  description: 'Transform education with AI-powered learning tools designed for modern classrooms. Personalized learning experiences for students, teachers, and parents.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
