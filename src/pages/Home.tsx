import React from 'react';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Services from '../components/sections/Services';
import Features from '../components/sections/Features';
import Portfolio from '../components/sections/Portfolio';
import Testimonials from '../components/sections/Testimonials';
import Contact from '../components/sections/Contact';

const Home: React.FC = () => {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Features />
      <Portfolio />
      <Testimonials />
      <Contact />
    </main>
  );
};

export default Home;
