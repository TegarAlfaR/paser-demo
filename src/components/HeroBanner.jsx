import React from 'react';

const HeroBanner = () => {
  return (
    <section className="relative h-[600px] flex items-center overflow-hidden">
      {/* TODO: Replace with actual hero background image */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-dishub-dark to-dishub-medium brightness-[0.4]"></div>
      
      <div className="container mx-auto px-4 md:px-12 relative z-10 text-white">
        <div className="max-w-3xl">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            DISHUB Paser: Berintegritas, Melayani dengan Sepenuh Hati
          </h2>
          <p className="text-lg md:text-xl mb-8 opacity-90 font-light">
            Meningkatkan konektivitas dan keselamatan transportasi di Kabupaten Paser
          </p>
          <a className="bg-dishub-medium hover:bg-blue-700 text-white px-8 py-3 rounded-md font-semibold transition-all inline-block shadow-lg" href="#">
            Lihat Berita Terkini
          </a>
        </div>
      </div>

      {/* Hero Slider Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
        <div className="w-8 h-1 bg-white rounded-full"></div>
        <div className="w-3 h-1 bg-white/50 rounded-full"></div>
        <div className="w-3 h-1 bg-white/50 rounded-full"></div>
        <div className="w-3 h-1 bg-white/50 rounded-full"></div>
      </div>
    </section>
  );
};

export default HeroBanner;
