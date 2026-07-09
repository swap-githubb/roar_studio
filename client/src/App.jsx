import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhatWeDo from './components/WhatWeDo';
import WhyChooseUs from './components/WhyChooseUs';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import Clients from './components/Clients';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import useScrollReveal from './hooks/useScrollReveal';
import './App.css';

function App() {
  // Initialize scroll reveal animations
  useScrollReveal();

  return (
    <div className="app-container">
      <Navbar />
      
      <main>
        <Hero />
        <WhatWeDo />
        <WhyChooseUs />
        <AboutUs />
        <Services />
        <Clients />
        <ContactUs />
      </main>

      <Footer />
    </div>
  );
}

export default App;
