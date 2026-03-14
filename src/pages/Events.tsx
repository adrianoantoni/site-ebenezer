import React, { useState } from 'react';
import { Calendar as CalendarIcon, MapPin, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { OptimizedImage } from '../components/ui/OptimizedImage';

const ITEMS_PER_PAGE = 5;

export const Events: React.FC = () => {
  const { events } = useApp();
  const [currentPage, setCurrentPage] = useState(1);

  // Pagination Logic
  const totalPages = Math.ceil(events.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentEvents = events.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-emerald-950 text-white py-32 text-center">
        <h1 className="text-4xl font-bold mb-4">Eventos e Agenda</h1>
        <p className="text-slate-300">Participe das nossas atividades e cultos.</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="space-y-6">
          {events.length === 0 ? (
            <div className="bg-white p-12 rounded-xl shadow-sm text-center text-slate-500">
              Nenhum evento agendado no momento.
            </div>
          ) : (
            currentEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col md:flex-row hover:shadow-md transition-shadow">
                <div className="md:w-64 h-48 md:h-auto bg-slate-200">
                  <OptimizedImage src={event.imageUrl} alt={event.title} className="w-full h-full" />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                    <span className="flex items-center gap-1 bg-primary-50 text-primary-700 px-3 py-1 rounded-full font-medium">
                      <CalendarIcon size={14} /> {new Date(event.date).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} /> {event.time}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{event.title}</h3>
                  <p className="text-slate-600 mb-4 line-clamp-2">{event.description}</p>
                  <div className="flex items-center text-slate-500 text-sm font-medium">
                    <MapPin size={16} className="mr-2 text-slate-400" /> {event.location}
                  </div>
                </div>
                <div className="bg-slate-50 px-6 py-4 md:py-0 flex items-center justify-center border-t md:border-t-0 md:border-l border-slate-100">
                  <Link
                    to={`/eventos/${event.id}`}
                    className="w-full md:w-auto px-6 py-2 bg-white border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors font-medium text-sm text-center"
                  >
                    Ver Detalhes
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center mt-12 gap-6">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-3 rounded-full border border-slate-300 hover:bg-white bg-white disabled:opacity-50 disabled:cursor-not-allowed text-slate-600 transition-colors shadow-sm"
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
              className="p-3 rounded-full border border-slate-300 hover:bg-white bg-white disabled:opacity-50 disabled:cursor-not-allowed text-slate-600 transition-colors shadow-sm"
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