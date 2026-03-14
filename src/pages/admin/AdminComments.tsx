import React, { useState } from 'react';
import { useApp } from '../../hooks/useApp';
import { Trash2, Flag, Check, MessageSquare, Search, ChevronLeft, ChevronRight } from 'lucide-react';

const ITEMS_PER_PAGE = 8;

export const AdminComments: React.FC = () => {
  const { comments, deleteComment, toggleCommentFlag, posts } = useApp();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  const getPostTitle = (postId: string) => {
    const post = posts.find(p => p.id === postId);
    return post ? post.title : 'Post removido';
  };

  // Filter Logic
  const filteredComments = comments.filter(c =>
    c.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredComments.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentComments = filteredComments.slice(startIndex, startIndex + ITEMS_PER_PAGE);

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
          <h1 className="text-2xl font-bold text-slate-900">Gerenciar Comentários</h1>
          <p className="text-slate-500">Modere as interações dos usuários no blog.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Buscar por autor ou conteúdo..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-primary-500 bg-white"
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>
          <div className="text-sm text-slate-500 hidden md:block">
            Total: <span className="font-bold">{filteredComments.length}</span>
          </div>
        </div>

        {currentComments.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <MessageSquare size={48} className="mx-auto mb-4 opacity-20" />
            <p>Nenhum comentário encontrado.</p>
          </div>
        ) : (
          <>
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-sm uppercase">
                <tr>
                  <th className="px-6 py-4 font-semibold w-1/4">Autor / Post</th>
                  <th className="px-6 py-4 font-semibold w-1/2">Comentário</th>
                  <th className="px-6 py-4 font-semibold">Data</th>
                  <th className="px-6 py-4 font-semibold text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {currentComments.map((comment) => (
                  <tr key={comment.id} className={`hover:bg-slate-50 transition-colors ${comment.isFlagged ? 'bg-red-50 hover:bg-red-100' : ''}`}>
                    <td className="px-6 py-4 align-top">
                      <div className="font-medium text-slate-900">{comment.author}</div>
                      <div className="text-xs text-slate-500 mt-1 line-clamp-1">
                        Em: {getPostTitle(comment.postId)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 align-top">
                      <p className="text-sm">{comment.content}</p>
                      {comment.isFlagged && (
                        <span className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-red-600">
                          <Flag size={12} /> Marcado como Spam/Inapropriado
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-slate-500 text-sm align-top whitespace-nowrap">
                      {new Date(comment.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right align-top space-x-2 whitespace-nowrap">
                      <button
                        onClick={() => toggleCommentFlag(comment.id)}
                        className={`p-2 rounded-lg transition-colors ${comment.isFlagged ? 'text-green-600 hover:bg-green-100' : 'text-amber-500 hover:bg-amber-100'}`}
                        title={comment.isFlagged ? "Aprovar" : "Marcar como Spam"}
                      >
                        {comment.isFlagged ? <Check size={18} /> : <Flag size={18} />}
                      </button>
                      <button
                        onClick={() => deleteComment(comment.id)}
                        className="text-slate-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-colors"
                        title="Excluir"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination Footer */}
            <div className="flex items-center justify-between px-6 py-4 bg-slate-50 dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700">
              <div className="text-sm text-slate-500 dark:text-slate-400">
                Mostrando <span className="font-medium dark:text-slate-200">{filteredComments.length > 0 ? startIndex + 1 : 0}</span> até <span className="font-medium dark:text-slate-200">{Math.min(startIndex + ITEMS_PER_PAGE, filteredComments.length)}</span> de <span className="font-medium dark:text-slate-200">{filteredComments.length}</span> comentários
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