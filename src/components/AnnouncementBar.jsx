import React from 'react';

const AnnouncementBar = () => {
  return (
    <div className="container mx-auto px-4 md:px-12 -mt-10 relative z-20">
      <div className="bg-dishub-orange rounded-xl p-4 md:p-6 flex flex-col md:flex-row items-center justify-between shadow-2xl gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-white/20 p-3 rounded-lg text-white">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.167H3.38a1.76 1.76 0 01-1.76-1.76V8.167a1.76 1.76 0 011.76-1.76h1.09l2.147-6.167a1.76 1.76 0 013.417.592zM15 8.167v7.666M18 10.167v3.666" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
          </div>
          <div className="text-white">
            <p className="font-bold text-sm md:text-base">
              PENGUMUMAN: <span className="font-normal opacity-90">Pelayanan Uji KIR Gratis berisku mulai 1 Januari 2024 untuk semua kendaraan bermotor di Kabupaten Paser!</span>
            </p>
          </div>
        </div>
        <a className="bg-white text-dishub-orange px-6 py-2 rounded-lg font-bold text-sm flex items-center gap-2 whitespace-nowrap hover:bg-gray-100 transition-all" href="#">
          Lihat Selengkapnya 
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M17 8l4 4m0 0l-4 4m4-4H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          </svg>
        </a>
      </div>
    </div>
  );
};

export default AnnouncementBar;
