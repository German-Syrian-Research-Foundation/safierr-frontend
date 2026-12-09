import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Pillars from './components/Pillars';
import Program from './components/Program';
import Speakers from './components/Speakers';
import Recommendations from './components/Recommendations';
import Podcast from './components/Podcast';
import Academy from './components/Academy';
import MobileApp from './components/MobileApp';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Pillars />
        <Program />
        <Speakers />
        <Recommendations />
        <Podcast />
        <Academy />
        <MobileApp />
      </main>
      <Footer />
    </>
  );
}
