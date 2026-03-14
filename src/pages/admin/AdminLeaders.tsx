import React, { useState, useEffect } from 'react';
import { useApp } from '../../hooks/useApp';
import { Plus, Trash2, Edit2, User, Image as ImageIcon, Upload, ChevronLeft, ChevronRight, CheckCircle, ArrowUp, ArrowDown, Search } from 'lucide-react';
import { Leader } from '../../types';

const ITEMS_PER_PAGE = 8;

export const AdminLeaders: React.FC = () => {
    const { leaders, addLeader, updateLeader, deleteLeader } = useApp();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);

    const [formData, setFormData] = useState<Partial<Leader>>({
        name: '',
        role: '',
        type: 'pastor',
        priority: 0,
        imageUrl: ''
    });
    const [searchTerm, setSearchTerm] = useState('');

    // Filter and Sort Logic
    const filteredLeaders = leaders.filter(l =>
        l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.role.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredLeaders.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentLeaders = [...filteredLeaders].sort((a, b) => {
        if (a.type !== b.type) return a.type === 'pastor' ? -1 : 1;
        return a.priority - b.priority;
    }).slice(startIndex, startIndex + ITEMS_PER_PAGE);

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
        setFormData({ name: '', role: '', type: 'pastor', priority: 0, imageUrl: '' });
        setIsModalOpen(true);
    };

    const handleOpenEdit = (leader: Leader) => {
        setEditingId(leader.id);
        setFormData({ ...leader });
        setIsModalOpen(true);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Validate file size (5MB = 5 * 1024 * 1024 bytes)
            if (file.size > 5 * 1024 * 1024) {
                alert('A imagem é muito grande. O limite máximo é 5MB.');
                e.target.value = ''; // Reset input
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, imageUrl: reader.result as string });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.name && formData.role) {
            if (editingId) {
                updateLeader(editingId, formData);
            } else {
                addLeader({
                    name: formData.name!,
                    role: formData.role!,
                    type: formData.type as 'pastor' | 'member' || 'pastor',
                    priority: formData.priority || 0,
                    imageUrl: formData.imageUrl || 'https://picsum.photos/400/500',
                    bio: formData.bio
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
                        <User className="text-primary-600" /> Equipe Pastoral & Liderança
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">Gerencie os pastores e líderes que aparecem na página inicial.</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Buscar líder..."
                            className="pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-primary-500 transition-all w-64 text-sm"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={handleOpenCreate}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-lg shadow-emerald-900/20 font-bold text-sm active:scale-95"
                    >
                        <Plus size={18} /> Novo Líder
                    </button>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-700">
                                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Líder</th>
                                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Cargo/Função</th>
                                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Tipo</th>
                                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Prioridade</th>
                                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentLeaders.map((leader) => (
                                <tr key={leader.id} className="border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-200 dark:border-slate-600 bg-slate-100 flex-shrink-0">
                                                <img src={leader.imageUrl} alt={leader.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="font-bold text-slate-900 dark:text-white uppercase text-sm tracking-tight">{leader.name}</div>
                                        </div>
                                    </td>
                                    <td className="p-4 text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-tight">{leader.role}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${leader.type === 'pastor'
                                            ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                                            }`}>
                                            {leader.type === 'pastor' ? 'Pastor' : 'Liderança'}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-black text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">{leader.priority}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => handleOpenEdit(leader)}
                                                className="p-2 text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/10 rounded-lg transition-all"
                                                title="Editar"
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                            <button
                                                onClick={() => {
                                                    if (window.confirm('Tem certeza que deseja remover este líder?')) {
                                                        deleteLeader(leader.id);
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
                            {filteredLeaders.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="p-20 text-center text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-900/20">
                                        <div className="flex flex-col items-center gap-3">
                                            <User size={48} className="text-slate-300 dark:text-slate-700" />
                                            <div>
                                                <p className="font-bold">Nenhum líder encontrado.</p>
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
                {filteredLeaders.length > 0 && (
                    <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="text-xs font-medium text-slate-500">
                            Mostrando <span className="text-slate-900 dark:text-slate-300">{startIndex + 1}</span> a <span className="text-slate-900 dark:text-slate-300">{Math.min(startIndex + ITEMS_PER_PAGE, filteredLeaders.length)}</span> de <span className="text-slate-900 dark:text-slate-300">{filteredLeaders.length}</span> líderes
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
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white dark:bg-slate-800 rounded-xl max-w-lg w-full shadow-2xl max-h-[90vh] border border-slate-100 dark:border-slate-700 flex flex-col">
                        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{editingId ? 'Editar Líder' : 'Novo Líder'}</h2>
                        </div>
                        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
                            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Nome Completo</label>
                                    <input
                                        className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        required
                                        placeholder="Ex: Pr. João Silva"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Cargo / Função</label>
                                    <input
                                        className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
                                        value={formData.role}
                                        onChange={e => setFormData({ ...formData, role: e.target.value })}
                                        required
                                        placeholder="Ex: Pastor Presidente"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Tipo</label>
                                        <select
                                            className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
                                            value={formData.type}
                                            onChange={e => setFormData({ ...formData, type: e.target.value as any })}
                                        >
                                            <option value="pastor">Pastor</option>
                                            <option value="member">Membro / Liderança</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Prioridade (Ordem)</label>
                                        <input
                                            type="number"
                                            className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
                                            value={formData.priority}
                                            onChange={e => setFormData({ ...formData, priority: parseInt(e.target.value) })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Biografia</label>
                                    <textarea
                                        className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none h-32 resize-none"
                                        value={formData.bio || ''}
                                        onChange={e => setFormData({ ...formData, bio: e.target.value })}
                                        placeholder="Breve biografia do líder..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Foto</label>
                                    <div className="flex gap-2 items-center">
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
                      hover:file:bg-primary-100"
                                        />
                                    </div>
                                    {formData.imageUrl && (
                                        <div className="mt-2 h-32 w-32 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden border-2 border-slate-200 dark:border-slate-600 relative group mx-auto">
                                            <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 p-6 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">Cancelar</button>
                                <button type="submit" className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-bold flex items-center gap-2 shadow-lg transition-transform active:scale-95"><CheckCircle size={20} /> Salvar Alterações</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
