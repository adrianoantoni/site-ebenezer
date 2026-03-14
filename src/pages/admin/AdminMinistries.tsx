import React, { useState, useEffect } from 'react';
import { useApp } from '../../hooks/useApp';
import { Plus, Trash2, Edit2, Image as ImageIcon, Search, ChevronLeft, ChevronRight, X, CheckCircle, Briefcase } from 'lucide-react';
import { Ministry } from '../../types';

const ITEMS_PER_PAGE = 8;

export const AdminMinistries: React.FC = () => {
  const { ministries, addMinistry, updateMinistry, deleteMinistry } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState<Partial<Ministry>>({
    name: '',
    description: '',
    leader: '',
    leaderRole: '',
    imageUrl: ''
  });

  // Filter Logic
  const filteredMinistries = ministries.filter(m =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.leader.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredMinistries.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentMinistries = filteredMinistries.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Reset to page 1 when searching
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleOpenCreate = () => {
    setEditingId(null);
    setFormData({ name: '', description: '', leader: '', leaderRole: '', imageUrl: '' });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (ministry: Ministry) => {
    setEditingId(ministry.id);
    setFormData({ ...ministry });
    setIsModalOpen(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name) {
      if (editingId) {
        updateMinistry(editingId, formData);
      } else {
        addMinistry({
          name: formData.name!,
          description: formData.description || '',
          leader: formData.leader || '',
          leaderRole: formData.leaderRole || '',
          imageUrl: formData.imageUrl || 'https://picsum.photos/400/300'
        });
      }
      setIsModalOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Briefcase className="text-primary-600" /> Gerenciar Ministérios
          </h1>
          <p className="text-slate-500 dark:text-slate-400">Adicione, edite ou remova os departamentos da igreja.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Buscar ministério..."
              className="pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-primary-500 transition-all w-64 text-sm"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={handleOpenCreate}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-lg shadow-emerald-900/20 font-bold text-sm active:scale-95"
          >
            <Plus size={18} /> Novo Ministério
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-700">
                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Ministério</th>
                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Liderança</th>
                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Descrição</th>
                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {currentMinistries.map((ministry) => (
                <tr key={ministry.id} className="border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-100 dark:border-slate-700">
                        <img src={ministry.imageUrl} alt={ministry.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="font-bold text-slate-900 dark:text-white uppercase text-sm tracking-tight">{ministry.name}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm font-bold text-slate-700 dark:text-slate-200 uppercase">
                      {ministry.leader}
                    </div>
                    <div className="text-[10px] text-primary-600 dark:text-primary-400 font-bold uppercase tracking-widest">
                      {ministry.leaderRole}
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs line-clamp-2">
                      {ministry.description}
                    </p>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleOpenEdit(ministry)}
                        className="p-2 text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/10 rounded-lg transition-all"
                        title="Editar"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('Tem certeza que deseja excluir este ministério?')) {
                            deleteMinistry(ministry.id);
                          }
                        }}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-all"
                        title="Excluir"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredMinistries.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-20 text-center text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-900/20">
                    <div className="flex flex-col items-center gap-3">
                      <Briefcase size={48} className="text-slate-300 dark:text-slate-700" />
                      <div>
                        <p className="font-bold">Nenhum ministério encontrado.</p>
                        <p className="text-sm">Tente ajustar sua busca ou adicione um novo.</p>
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {filteredMinistries.length > 0 && (
          <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs font-medium text-slate-500">
              Mostrando <span className="text-slate-900 dark:text-slate-300">{startIndex + 1}</span> a <span className="text-slate-900 dark:text-slate-300">{Math.min(startIndex + ITEMS_PER_PAGE, filteredMinistries.length)}</span> de <span className="text-slate-900 dark:text-slate-300">{filteredMinistries.length}</span> ministérios
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 transition-all"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${currentPage === page
                      ? 'bg-primary-600 text-white shadow-lg shadow-primary-900/20'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
                      }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages || totalPages === 0}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 transition-all"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-lg w-full shadow-2xl max-h-[90vh] border border-slate-100 dark:border-slate-700 flex flex-col overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white uppercase tracking-tight">{editingId ? 'Editar Ministério' : 'Novo Ministério'}</h2>
                <p className="text-[10px] text-primary-600 font-bold uppercase tracking-widest mt-1">Informações do Departamento</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
              <div className="flex-1 overflow-y-auto p-6 space-y-5 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700">
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-1.5">Nome do Ministério</label>
                  <input
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none dark:text-white text-sm transition-all"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="Ex: Ministério Infantil"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-1.5">Nome do Líder</label>
                    <input
                      className="w-full p-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none dark:text-white text-sm transition-all"
                      value={formData.leader}
                      onChange={e => setFormData({ ...formData, leader: e.target.value })}
                      placeholder="Ex: Diácono João"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-1.5">Cargo/Função</label>
                    <input
                      className="w-full p-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none dark:text-white text-sm transition-all"
                      value={formData.leaderRole}
                      onChange={e => setFormData({ ...formData, leaderRole: e.target.value })}
                      placeholder="Ex: Coordenador"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-1.5">Imagem de Capa</label>
                  <div className="flex gap-4 items-start">
                    <div className="relative group">
                      <div className="w-24 h-24 rounded-2xl bg-slate-100 dark:bg-slate-900 border-2 border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center overflow-hidden">
                        {formData.imageUrl ? (
                          <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon className="text-slate-300" size={32} />
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                      </div>
                      <div className="absolute -bottom-2 -right-2 bg-primary-600 text-white p-1.5 rounded-lg shadow-lg group-hover:scale-110 transition-transform">
                        <Plus size={14} />
                      </div>
                    </div>
                    <div className="flex-1 pt-2">
                      <p className="text-[10px] text-slate-400 font-bold uppercase leading-tight">Clique no ícone ao lado selecione uma imagem para representar o ministério.</p>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-1.5">Descrição</label>
                  <textarea
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl h-32 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none text-sm transition-all"
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Descreva o propósito e as atividades..."
                  ></textarea>
                </div>
              </div>
              <div className="flex justify-end gap-3 p-6 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 text-slate-500 dark:text-slate-400 hover:text-slate-700 font-bold text-sm transition-colors uppercase tracking-widest">Cancelar</button>
                <button type="submit" className="px-8 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 font-black flex items-center gap-2 shadow-xl shadow-emerald-900/20 active:scale-95 transition-all text-sm uppercase tracking-tighter">
                  <CheckCircle size={18} /> {editingId ? 'Salvar Alterações' : 'Criar Ministério'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};