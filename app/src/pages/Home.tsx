import React from 'react';
import MeshGradient from '../components/MeshGradient';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Generator from '../components/Generator';
import HowItWorks from '../components/HowItWorks';
import Features from '../components/Features';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-roblox-bg font-cairo" dir="rtl">
      <MeshGradient />
      <Navbar />
      <main>
        <Hero />
        <Generator />
        <HowItWorks />
        <Features />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
