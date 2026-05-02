import React from 'react';

const Navbar = () => {
  return (
    <>
      {/* TopHeader */}
      <div className="bg-dishub-dark text-white text-xs py-2 px-4 md:px-12 flex justify-between items-center border-b border-white/10">
        <div className="flex gap-4">
          <a className="hover:text-gray-300" href="#">Beranda</a>
          <span className="opacity-30">|</span>
          <a className="hover:text-gray-300" href="#">DISHUB Kabupaten Paser</a>
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path clipRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" fillRule="evenodd"></path>
          </svg>
          <a className="hover:text-gray-300" href="#">Log out</a>
        </div>
      </div>

      {/* MainNavigation */}
      <header className="bg-dishub-medium text-white sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 md:px-12 py-3 flex justify-between items-center">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            {/* TODO: Replace with actual logo image */}
            <div className="h-12 w-12 bg-white/20 rounded-lg flex items-center justify-center text-xs">
              LOGO
            </div>
            <div className="leading-tight">
              <h1 className="font-bold text-sm md:text-base">Dinas Perhubungan</h1>
              <p className="text-xs font-semibold uppercase tracking-wider">(DISHUB)</p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
            <a className="border-b-2 border-white pb-1" href="#">Beranda</a>
            <a className="hover:opacity-80" href="#">Tentang Kami</a>
            <div className="flex items-center gap-1 cursor-pointer hover:opacity-80">
              <span>Layanan</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
            </div>
            <a className="hover:opacity-80" href="#">Berita</a>
            <a className="hover:opacity-80" href="#">Publikasi</a>
            <a className="hover:opacity-80" href="#">Hubungi Kami</a>
            <a className="bg-white text-dishub-dark px-5 py-2 rounded-lg font-bold shadow-sm hover:bg-gray-100 transition-colors" href="#">
              Login User
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M4 6h16M4 12h16m-7 6h7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
          </button>
        </div>
      </header>
    </>
  );
};

export default Navbar;
