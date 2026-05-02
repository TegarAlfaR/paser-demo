import React from 'react';

const LeadershipSection = () => {
  return (
    <section>
      <h3 className="text-2xl md:text-3xl font-bold text-dishub-dark mb-8">Pimpinan DISHUB Paser</h3>
      <div className="flex items-center gap-6 p-6 bg-white rounded-2xl shadow-sm border border-gray-100 max-w-md">
        {/* TODO: Replace with actual leader photo */}
        <div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-gray-100 bg-gradient-to-br from-dishub-medium to-dishub-dark flex items-center justify-center text-white text-xs">
          Photo
        </div>
        <div>
          <h4 className="text-xl font-bold text-dishub-dark">H. Inayatullah, S.Sos., M.Si</h4>
          <p className="text-gray-500 font-medium">Kepala DISHUB Paser</p>
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;
