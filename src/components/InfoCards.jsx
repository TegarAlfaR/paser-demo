import React from 'react';

const InfoCards = () => {
  return (
    <section>
      <h3 className="text-2xl md:text-3xl font-bold text-dishub-dark mb-8">Informasi Penting</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="bg-dishub-medium text-white p-6 rounded-xl flex items-center gap-5 shadow-md hover:scale-[1.02] transition-transform cursor-pointer">
          <div className="bg-white/10 p-4 rounded-lg">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
          </div>
          <span className="text-xl font-bold leading-tight">Status Jalan &<br/>Lalu Lintas</span>
        </div>

        {/* Card 2 */}
        <div className="bg-dishub-medium text-white p-6 rounded-xl flex items-center gap-5 shadow-md hover:scale-[1.02] transition-transform cursor-pointer">
          <div className="bg-white/10 p-4 rounded-lg">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
          </div>
          <span className="text-xl font-bold leading-tight">Angkutan Umum<br/>& Trayek</span>
        </div>

        {/* Card 3 */}
        <div className="bg-dishub-medium text-white p-6 rounded-xl flex items-center gap-5 shadow-md hover:scale-[1.02] transition-transform cursor-pointer">
          <div className="bg-white/10 p-4 rounded-lg">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
          </div>
          <span className="text-xl font-bold leading-tight">Jadwal Layanan<br/>& Pengaduan</span>
        </div>
      </div>
    </section>
  );
};

export default InfoCards;
