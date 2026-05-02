import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dishub-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Col 1: Contact */}
        <div className="space-y-6">
          <h5 className="text-xl font-bold">Ada Pertanyaan?</h5>
          <ul className="space-y-4 text-sm text-gray-300">
            <li className="flex items-start gap-3">
              <svg className="w-5 h-5 mt-1 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
              <span>Aderas. Urwan Kabupaten Paser, Rendan Saal2, Tanah Grogot</span>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
              <span>(083) 2356-5330</span>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
              <span>informs@dishub.com</span>
            </li>
          </ul>
          <div className="flex gap-4">
            {/* TODO: Replace with actual social media icons */}
            <a className="p-2 bg-white/10 rounded-full hover:bg-dishub-orange transition-colors w-10 h-10 flex items-center justify-center text-xs" href="#">IG</a>
            <a className="p-2 bg-white/10 rounded-full hover:bg-dishub-orange transition-colors w-10 h-10 flex items-center justify-center text-xs" href="#">X</a>
            <a className="p-2 bg-white/10 rounded-full hover:bg-dishub-orange transition-colors w-10 h-10 flex items-center justify-center text-xs" href="#">YT</a>
            <a className="p-2 bg-white/10 rounded-full hover:bg-dishub-orange transition-colors w-10 h-10 flex items-center justify-center text-xs" href="#">TT</a>
          </div>
        </div>

        {/* Col 2: News Links */}
        <div className="space-y-6">
          <h5 className="text-xl font-bold">Berita Terbaru</h5>
          <ul className="space-y-4 text-sm text-gray-300">
            <li><a className="hover:text-white transition-colors" href="#">DISHUB Paser Resmikan 18 Tenaga Honorer Baru</a></li>
            <li><a className="hover:text-white transition-colors" href="#">Hubungan Keuangan Pusat dan Daerah</a></li>
            <li><a className="hover:text-white transition-colors" href="#">Sosialisasi UU No. 1 Tahun 2022 tentang Hubungan Keuangan Pusat dan Daerah</a></li>
          </ul>
        </div>

        {/* Col 3: Services Links */}
        <div className="space-y-6">
          <h5 className="text-xl font-bold">Pelayanan</h5>
          <ul className="space-y-4 text-sm text-gray-300">
            <li><a className="hover:text-white transition-colors" href="#">Beranda</a></li>
            <li><a className="hover:text-white transition-colors" href="#">Izin Trayek & Operasi</a></li>
            <li><a className="hover:text-white transition-colors" href="#">Parkir & Terminal</a></li>
            <li><a className="hover:text-white transition-colors" href="#">Hubungi Kami</a></li>
            <li><a className="hover:text-white transition-colors" href="#">Pengaduan Masyarakat</a></li>
          </ul>
          <div className="pt-4">
            {/* TODO: Replace with actual Play Store badge */}
            <div className="h-10 bg-white/10 rounded px-4 flex items-center text-xs">Play Store Badge</div>
          </div>
        </div>

        {/* Col 4: Map */}
        <div className="space-y-6">
          <h5 className="text-xl font-bold">Lokasi Kami</h5>
          {/* TODO: Replace with actual map image or embed */}
          <div className="rounded-xl overflow-hidden h-48 bg-slate-700 relative border border-white/20 flex items-center justify-center text-sm">
            Map Placeholder
            <div className="absolute top-2 left-2 bg-white text-black p-2 rounded text-[10px] shadow-lg flex items-center gap-2">
              <span className="font-bold">DISHUB Kabupate...</span>
              <span className="text-blue-500 underline">Lihat peta...</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 md:px-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 gap-4">
        <p>© 2022 Pemerintahan DISHUB Kabupaten Paser</p>
        <div className="flex gap-4">
          <a className="hover:text-white" href="#">Pemerintah website ragen.virg</a>
          <span>·</span>
          <a className="hover:text-white" href="#">Dinas gowerintant website</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
