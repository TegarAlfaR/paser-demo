import React from 'react';

const NewsSection = () => {
  const newsItems = [
    {
      date: '30 Juni 2025',
      title: 'DISHUB Paser Resmikan 18 Tenaga Honorer Baru',
      // TODO: Replace with actual news image 1
    },
    {
      date: '30 Juni 2025',
      title: 'Sosialisasi UU No. 1 Tahun 2022 tentang Hubungan Keuangan Pusat dan Daerah',
      // TODO: Replace with actual news image 2
    },
    {
      date: '30 Juni 2025',
      title: 'Penertiban Kendaraan ODOL di Jalan Trans Kaltim',
      // TODO: Replace with actual news image 3
    },
  ];

  return (
    <section>
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-2xl md:text-3xl font-bold text-dishub-dark">Berita Terbaru</h3>
        <div className="flex gap-2">
          <button className="p-2 border border-gray-200 rounded-full hover:bg-gray-100">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
          </button>
          <button className="p-2 border border-gray-200 rounded-full hover:bg-gray-100">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {newsItems.map((news, index) => (
          <div key={index} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
            {/* TODO: Replace with actual image */}
            <div className="h-56 overflow-hidden bg-gradient-to-br from-dishub-medium to-dishub-dark flex items-center justify-center text-white text-sm">
              News Image {index + 1}
            </div>
            <div className="p-6">
              <p className="text-gray-400 text-sm mb-2">{news.date}</p>
              <h4 className="font-bold text-lg leading-tight hover:text-dishub-medium cursor-pointer">
                {news.title}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewsSection;
