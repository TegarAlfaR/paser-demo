import React from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import AnnouncementBar from './components/AnnouncementBar';
import InfoCards from './components/InfoCards';
import NewsSection from './components/NewsSection';
import ServiceGrid from './components/ServiceGrid';
import LeadershipSection from './components/LeadershipSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-gray-50 text-slate-800">
      <Navbar />
      <HeroBanner />
      <AnnouncementBar />
      
      <main className="container mx-auto px-4 md:px-12 py-16 space-y-20">
        <InfoCards />
        <NewsSection />
        <ServiceGrid />
        <LeadershipSection />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
