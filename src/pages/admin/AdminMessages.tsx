import React, { useState } from 'react';
import { useApp } from '../../hooks/useApp';
import { Trash2, MailOpen, Mail, Clock, Search, ChevronLeft, ChevronRight } from 'lucide-react';

const ITEMS_PER_PAGE = 3;

export const AdminMessages: React.FC = () => {
  const { messages, markMessageRead, deleteMessage } = useApp();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  // Filter Logic
  const filteredMessages = messages.filter(msg =>
    msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    msg.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredMessages.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentMessages = filteredMessages.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Caixa de Entrada</h1>
          <p className="text-slate-500 dark:text-slate-400">Mensagens enviadas pelo formulário de contato.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden transition-colors duration-300">
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Buscar por nome, email ou mensagem..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-emerald-500 bg-white dark:bg-slate-700 dark:text-white dark:placeholder-slate-400"
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>
          <div className="text-sm text-slate-500 dark:text-slate-400 hidden md:block">
            Total: <span className="font-bold dark:text-slate-200">{filteredMessages.length}</span>
          </div>
        </div>

        {currentMessages.length === 0 ? (
          <div className="p-12 text-center text-slate-500 dark:text-slate-400">
            <Mail size={48} className="mx-auto mb-4 opacity-20" />
            <p>Nenhuma mensagem recebida.</p>
          </div>
        ) : (
          <>
            <div className="divide-y divide-slate-100 dark:divide-slate-700">
              {currentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-6 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer ${!msg.read ? 'bg-blue-50/50 dark:bg-blue-900/20' : ''}`}
                  onClick={() => markMessageRead(msg.id)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                      <span className={`w-2 h-2 rounded-full ${!msg.read ? 'bg-emerald-500' : 'bg-transparent'}`}></span>
                      <h3 className={`font-medium text-slate-900 dark:text-white ${!msg.read ? 'font-bold' : ''}`}>{msg.name}</h3>
                      <span className="text-sm text-slate-500 dark:text-slate-400">&lt;{msg.email}&gt;</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock size={12} /> {new Date(msg.date).toLocaleDateString()}
                      </span>
                      <button
                        onClick={(e) => { e.stopPropagation(); deleteMessage(msg.id); }}
                        className="text-slate-400 hover:text-red-500 p-1"
                        title="Excluir"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 pl-5">{msg.message}</p>
                </div>
              ))}
            </div>

            {/* Pagination Footer */}
            <div className="flex items-center justify-between px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700">
              <div className="text-sm text-slate-500 dark:text-slate-400">
                Mostrando <span className="font-medium dark:text-slate-200">{filteredMessages.length > 0 ? startIndex + 1 : 0}</span> até <span className="font-medium dark:text-slate-200">{Math.min(startIndex + ITEMS_PER_PAGE, filteredMessages.length)}</span> de <span className="font-medium dark:text-slate-200">{filteredMessages.length}</span> mensagens
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-200 transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>

                {/* Page Numbers */}
                {totalPages > 0 && (
                  <div className="flex gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`min-w-[2.5rem] px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === page
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-200 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600'
                          }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                )}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages || totalPages === 0}
                  className="p-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-200 transition-colors"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};