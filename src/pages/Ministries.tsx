import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { OptimizedImage } from '../components/ui/OptimizedImage';

const ITEMS_PER_PAGE = 4;

export const Ministries: React.FC = () => {
  const { ministries } = useApp();
  const [currentPage, setCurrentPage] = useState(1);

  // Pagination Logic
  const totalPages = Math.ceil(ministries.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentMinistries = ministries.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="bg-emerald-950 text-white py-40 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">Ministérios</h1>
        <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto px-4 font-light">
          Descubra onde você pode servir e se encaixar na nossa família.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 gap-16">
          {currentMinistries.map((min, idx) => (
            <div key={min.id} className={`flex flex-col md:flex-row gap-8 items-center ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="w-full md:w-1/2 h-64 md:h-96 rounded-2xl overflow-hidden shadow-xl transform transition-transform hover:scale-[1.02] duration-300">
                <OptimizedImage src={min.imageUrl} alt={min.name} className="w-full h-full" />
              </div>
              <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">{min.name}</h2>
                <p className="text-slate-600 text-lg leading-relaxed">{min.description.substring(0, 150)}...</p>
                <Link
                  to={`/ministerios/${min.id}`}
                  className="inline-block px-8 py-3 border-2 border-primary-600 text-primary-600 font-bold rounded-full hover:bg-primary-50 transition-colors uppercase tracking-wide text-sm"
                >
                  Saiba Mais
                </Link>
              </div>
            </div>
          ))}

          {ministries.length === 0 && (
            <div className="text-center py-20 text-slate-500 text-lg">
              Nenhum ministério cadastrado no momento.
            </div>
          )}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center mt-16 gap-6">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-3 rounded-full border border-slate-300 hover:bg-slate-50 bg-white disabled:opacity-50 disabled:cursor-not-allowed text-slate-600 transition-colors shadow-sm"
              title="Página Anterior"
            >
              <ChevronLeft size={20} />
            </button>

            <span className="text-slate-600 font-medium">
              Página <span className="text-slate-900 font-bold">{currentPage}</span> de {totalPages}
            </span>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-3 rounded-full border border-slate-300 hover:bg-slate-50 bg-white disabled:opacity-50 disabled:cursor-not-allowed text-slate-600 transition-colors shadow-sm"
              title="Próxima Página"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};