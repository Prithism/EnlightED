import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import FeatureSplit from './components/FeatureSplit';
import FeaturesGrid from './components/FeaturesGrid';
import QuizSection from './components/QuizSection';
import StudentParent from './components/StudentParent';
import AISection from './components/AISection';
import Benefits from './components/Benefits';
import Testimonials from './components/Testimonials';
import Values from './components/Values';
import Team from './components/Team';
import Mission from './components/Mission';
import AboutHero from './components/AboutHero';
import AboutText from './components/AboutText';
import Footer from './components/Footer';
import FloatingNav from './components/FloatingNav';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Stats />
      <FeatureSplit />
      <FeaturesGrid />
      <QuizSection />
      <StudentParent />
      <AISection />
      <Benefits />
      <Testimonials />
      <Values />
      <Team />
      <Mission />
      <AboutHero />
      <AboutText />
      <Footer />
      <FloatingNav />
    </div>
  );
}

export default App;
