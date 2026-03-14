import React, { useState, useRef } from 'react';
import { useApp } from '../../hooks/useApp';
import { Plus, Trash2, Edit2, Search, Eye, Image as ImageIcon, Upload, ChevronLeft, ChevronRight, Tag, Bold, Italic, List, Link as LinkIcon, Type, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Post } from '../../types';

const ITEMS_PER_PAGE = 5;

export const AdminPosts: React.FC = () => {
  const { posts, addPost, updatePost, deletePost } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Search and Pagination State
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [formData, setFormData] = useState<Partial<Post>>({
    title: '',
    excerpt: '',
    content: '',
    author: 'Admin',
    imageUrl: '',
    tags: []
  });

  // Local state for tags input string
  const [tagsInput, setTagsInput] = useState('');

  // Ref for textarea to handle insertion
  const contentRef = useRef<HTMLTextAreaElement>(null);

  // Filter Logic
  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredPosts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentPosts = filteredPosts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page on new search
  };

  const handleOpenCreate = () => {
    setEditingId(null);
    setFormData({ title: '', excerpt: '', content: '', author: 'Admin', imageUrl: '', tags: [] });
    setTagsInput('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (post: Post) => {
    setEditingId(post.id);
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      author: post.author,
      imageUrl: post.imageUrl,
      tags: post.tags
    });
    setTagsInput(post.tags.join(', '));
    setIsModalOpen(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('A imagem é muito grande. O limite máximo é 5MB.');
        e.target.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const insertMarkdown = (prefix: string, suffix: string = '') => {
    if (contentRef.current) {
      const start = contentRef.current.selectionStart;
      const end = contentRef.current.selectionEnd;
      const text = formData.content || '';
      const before = text.substring(0, start);
      const selection = text.substring(start, end);
      const after = text.substring(end);

      const newText = `${before}${prefix}${selection}${suffix}${after}`;
      setFormData({ ...formData, content: newText });

      // Restore focus (timeout needed for React re-render)
      setTimeout(() => {
        contentRef.current?.focus();
        contentRef.current?.setSelectionRange(start + prefix.length, end + prefix.length);
      }, 0);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.content) {
      // Process tags from string
      const processedTags = tagsInput.split(',').map(t => t.trim()).filter(t => t !== '');
      const finalTags = processedTags.length > 0 ? processedTags : ['Geral'];

      if (editingId) {
        // Update
        updatePost(editingId, { ...formData, tags: finalTags });
      } else {
        // Create
        addPost({
          title: formData.title!,
          excerpt: formData.excerpt || '',
          content: formData.content!,
          author: formData.author || 'Admin',
          imageUrl: formData.imageUrl || 'https://picsum.photos/800/400',
          tags: finalTags,
          likes: 0,
          loves: 0
        });
      }
      setIsModalOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Gerenciar Publicações</h1>
          <p className="text-slate-500 dark:text-slate-400">Crie, edite ou remova conteúdos do blog.</p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-lg shadow-emerald-900/20"
        >
          <Plus size={18} /> Nova Publicação
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden transition-colors duration-300">
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Buscar por título ou autor..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-primary-500 bg-white dark:bg-slate-700 dark:text-white dark:placeholder-slate-400"
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>
          <div className="text-sm text-slate-500 dark:text-slate-400 hidden md:block">
            Total: <span className="font-bold dark:text-slate-200">{filteredPosts.length}</span>
          </div>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 text-sm uppercase">
            <tr>
              <th className="px-6 py-4 font-semibold">Título</th>
              <th className="px-6 py-4 font-semibold">Autor</th>
              <th className="px-6 py-4 font-semibold">Data</th>
              <th className="px-6 py-4 font-semibold text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {currentPosts.length > 0 ? (
              currentPosts.map((post) => (
                <tr key={post.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={post.imageUrl}
                        alt=""
                        loading="lazy"
                        className="w-10 h-10 rounded-md object-cover border border-slate-200 dark:border-slate-600"
                      />
                      <div>
                        <span className="font-medium text-slate-900 dark:text-white block">{post.title}</span>
                        <div className="flex gap-1 mt-1">
                          {post.tags.slice(0, 2).map(tag => (
                            <span key={tag} className="text-[10px] bg-slate-100 dark:bg-slate-600 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-300">{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{post.author}</td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400 text-sm">{post.date}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <Link to={`/blog/${post.id}`} target="_blank" className="text-slate-400 hover:text-blue-500 inline-block p-1" title="Visualizar">
                      <Eye size={18} />
                    </Link>
                    <button onClick={() => handleOpenEdit(post)} className="text-slate-400 hover:text-primary-600 p-1" title="Editar">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => deletePost(post.id)} className="text-slate-400 hover:text-red-500 p-1" title="Excluir">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-slate-500 dark:text-slate-400">
                  Nenhuma publicação encontrada.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination Footer */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-50 dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700">
          <div className="text-sm text-slate-500 dark:text-slate-400">
            Mostrando <span className="font-medium dark:text-slate-200">{filteredPosts.length > 0 ? startIndex + 1 : 0}</span> até <span className="font-medium dark:text-slate-200">{Math.min(startIndex + ITEMS_PER_PAGE, filteredPosts.length)}</span> de <span className="font-medium dark:text-slate-200">{filteredPosts.length}</span> resultados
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
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-2xl w-full shadow-2xl max-h-[90vh] border border-slate-100 dark:border-slate-700 flex flex-col">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{editingId ? 'Editar Publicação' : 'Criar Nova Publicação'}</h2>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Título</label>
                  <input
                    className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    required
                    placeholder="Ex: Reflexão Dominical"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Resumo</label>
                  <input
                    className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
                    value={formData.excerpt}
                    onChange={e => setFormData({ ...formData, excerpt: e.target.value })}
                    placeholder="Breve descrição para a lista..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Autor</label>
                    <input
                      className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
                      value={formData.author}
                      onChange={e => setFormData({ ...formData, author: e.target.value })}
                      placeholder="Nome do autor"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Tags</label>
                    <input
                      className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
                      value={tagsInput}
                      onChange={e => setTagsInput(e.target.value)}
                      placeholder="Separe por vírgulas (Ex: Fé, Jovens)"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Imagem de Capa</label>
                  <div className="flex gap-2 items-center">
                    <div className="relative flex-1">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="w-full text-sm text-slate-500 dark:text-slate-400
                        file:mr-4 file:py-2 file:px-4
                        file:rounded-full file:border-0
                        file:text-sm file:font-semibold
                        file:bg-primary-50 file:text-primary-700
                        dark:file:bg-slate-700 dark:file:text-white
                        hover:file:bg-primary-100 dark:hover:file:bg-slate-600"
                      />
                    </div>
                  </div>
                  {formData.imageUrl && (
                    <div className="mt-2 h-40 w-full bg-slate-100 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-600 relative group">
                      <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, imageUrl: '' })}
                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Conteúdo (Markdown Suportado)</label>

                  {/* Markdown Toolbar */}
                  <div className="flex items-center gap-1 mb-1 p-1 bg-slate-100 dark:bg-slate-700 rounded-t-lg border border-slate-300 dark:border-slate-600 border-b-0">
                    <button type="button" onClick={() => insertMarkdown('**', '**')} className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-600 rounded text-slate-700 dark:text-slate-300" title="Negrito">
                      <Bold size={16} />
                    </button>
                    <button type="button" onClick={() => insertMarkdown('*', '*')} className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-600 rounded text-slate-700 dark:text-slate-300" title="Itálico">
                      <Italic size={16} />
                    </button>
                    <button type="button" onClick={() => insertMarkdown('### ', '')} className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-600 rounded text-slate-700 dark:text-slate-300" title="Subtítulo">
                      <Type size={16} />
                    </button>
                    <div className="w-px h-4 bg-slate-300 dark:bg-slate-500 mx-1"></div>
                    <button type="button" onClick={() => insertMarkdown('- ', '')} className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-600 rounded text-slate-700 dark:text-slate-300" title="Lista">
                      <List size={16} />
                    </button>
                    <button type="button" onClick={() => insertMarkdown('[Texto](', 'http://...)')} className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-600 rounded text-slate-700 dark:text-slate-300" title="Link">
                      <LinkIcon size={16} />
                    </button>
                  </div>

                  <textarea
                    ref={contentRef}
                    className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-b-lg h-64 bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none font-mono text-sm"
                    value={formData.content}
                    onChange={e => setFormData({ ...formData, content: e.target.value })}
                    required
                    placeholder="Escreva sua mensagem aqui... Use **negrito**, *itálico*, ou - listas."
                  ></textarea>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Dica: Você pode usar formatação Markdown básica.
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-3 p-6 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">Cancelar</button>
                <button type="submit" className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-bold flex items-center gap-2 shadow-lg"><CheckCircle size={20} /> Salvar Publicação</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};