import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Programs from './components/sections/Programs';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Trainers from './components/sections/Trainers';
import Transformations from './components/sections/Transformations';
import Memberships from './components/sections/Memberships';
import Testimonials from './components/sections/Testimonials';
import Gallery from './components/sections/Gallery';
import CTA from './components/sections/CTA';
import Contact from './components/sections/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-zinc-950 min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <WhyChooseUs />
      <Trainers />
      <Transformations />
      <Memberships />
      <Testimonials />
      <Gallery />
      <CTA />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
