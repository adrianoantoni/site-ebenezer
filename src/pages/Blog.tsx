import React, { useState } from 'react';
import { useApp } from '../hooks/useApp';
import { User, Tag, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OptimizedImage } from '../components/ui/OptimizedImage';

const ITEMS_PER_PAGE = 6;

export const Blog: React.FC = () => {
  const { posts } = useApp();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  // Filter Logic
  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredPosts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentPosts = filteredPosts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to page 1 on search
  };

  // Helper to strip markdown for preview
  const stripMarkdown = (text: string) => {
    return text.replace(/(\*\*|\*|###|\[.*?\]\(.*?\))/g, '').trim();
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-emerald-950 text-white py-32 text-center">
        <h1 className="text-4xl font-bold mb-4">Blog & Mensagens</h1>
        <p className="text-slate-300">Edificação para o seu dia a dia.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-12 relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Buscar por título ou tema..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full pl-12 pr-4 py-3 rounded-full border border-slate-200 shadow-sm focus:ring-2 focus:ring-primary-500 focus:outline-none transition-all"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentPosts.map((post) => (
            <Link to={`/blog/${post.id}`} key={post.id} className="block group h-full">
              <article className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300 border border-slate-100 group-hover:border-primary-100 h-full">
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-10 duration-300" />
                  <OptimizedImage
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col relative z-20 bg-white">
                  <div className="flex items-center gap-2 mb-3">
                    {post.tags.map(tag => (
                      <span key={tag} className="text-xs font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded-md uppercase tracking-wide">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors duration-300">{post.title}</h2>
                  <p className="text-slate-600 text-sm mb-6 line-clamp-3 flex-1">{stripMarkdown(post.excerpt)}</p>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center gap-1">
                      <User size={14} /> {post.author}
                    </div>
                    <div>{new Date(post.date).toLocaleDateString()}</div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center mt-12 gap-6">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-3 rounded-full border border-slate-300 hover:bg-white bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed text-slate-600 transition-colors shadow-sm hover:shadow-md"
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
              className="p-3 rounded-full border border-slate-300 hover:bg-white bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed text-slate-600 transition-colors shadow-sm hover:shadow-md"
              title="Próxima Página"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}

        {filteredPosts.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            {searchTerm ? 'Nenhuma publicação encontrada para sua busca.' : 'Nenhuma publicação encontrada.'}
          </div>
        )}
      </div>
    </div>
  );
};