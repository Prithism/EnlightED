import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import FeatureSplit from '@/components/FeatureSplit';
import FeaturesGrid from '@/components/FeaturesGrid';
import QuizSection from '@/components/QuizSection';
import StudentParent from '@/components/StudentParent';
import AISection from '@/components/AISection';
import Benefits from '@/components/Benefits';
import Testimonials from '@/components/Testimonials';
import Values from '@/components/Values';
import Team from '@/components/Team';
import Mission from '@/components/Mission';
import AboutHero from '@/components/AboutHero';
import AboutText from '@/components/AboutText';
import Footer from '@/components/Footer';
import FloatingNav from '@/components/FloatingNav';

export default function Home() {
  return (
    <main className="bg-bg-light dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <section id="home">
        <Hero />
        <Stats />
      </section>
      <section id="features">
        <FeatureSplit />
        <FeaturesGrid />
        <QuizSection />
        <StudentParent />
        <AISection />
        <Benefits />
      </section>
      <section id="testimonials">
        <Testimonials />
      </section>
      <section id="about">
        <Values />
        <Team />
        <Mission />
        <AboutHero />
        <AboutText />
      </section>
      <Footer />
      <FloatingNav />
    </main>
  );
}
