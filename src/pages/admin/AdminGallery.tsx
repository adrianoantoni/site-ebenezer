import React, { useState } from 'react';
import { useApp } from '../../hooks/useApp';
import { Plus, Trash2, Edit2, Image as ImageIcon, Upload, ChevronLeft, ChevronRight, CheckCircle, Search, X } from 'lucide-react';
import { GalleryAlbum } from '../../types';

const ITEMS_PER_PAGE = 8;

export const AdminGallery: React.FC = () => {
    const { albums, addAlbum, updateAlbum, deleteAlbum } = useApp();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');

    const [formData, setFormData] = useState<Partial<GalleryAlbum>>({
        title: '',
        description: '',
        images: []
    });

    const filteredAlbums = albums.filter(a =>
        a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (a.description && a.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const totalPages = Math.ceil(filteredAlbums.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentAlbums = [...filteredAlbums].sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ).slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const handleOpenCreate = () => {
        setEditingId(null);
        setFormData({ title: '', description: '', images: [] });
        setIsModalOpen(true);
    };

    const handleOpenEdit = (album: GalleryAlbum) => {
        setEditingId(album.id);
        setFormData({ ...album });
        setIsModalOpen(true);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            Array.from(files).forEach(file => {
                // Validate file size (5MB = 5 * 1024 * 1024 bytes)
                if (file.size > 5 * 1024 * 1024) {
                    alert(`O arquivo ${file.name} é muito grande. O limite máximo é 5MB.`);
                    return;
                }

                const reader = new FileReader();
                reader.onloadend = () => {
                    const newImage = {
                        id: Math.random().toString(36).substr(2, 9),
                        albumId: editingId || '',
                        imageUrl: reader.result as string,
                        type: 'image' as const,
                        createdAt: new Date().toISOString()
                    };
                    setFormData(prev => ({
                        ...prev,
                        images: [...(prev.images || []), newImage]
                    }));
                };
                reader.readAsDataURL(file);
            });
            e.target.value = ''; // Reset input
        }
    };

    const removeImage = (index: number) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images?.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.title) {
            if (editingId) {
                updateAlbum(editingId, formData);
            } else {
                addAlbum({
                    title: formData.title!,
                    description: formData.description || '',
                    images: formData.images || []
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
                        <ImageIcon className="text-primary-600" /> Galeria de Fotos
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">Gerencie os álbuns de fotos que aparecem no site.</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Buscar álbum..."
                            className="pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-primary-500 transition-all w-64 text-sm"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={handleOpenCreate}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-lg shadow-emerald-900/20 font-bold text-sm active:scale-95"
                    >
                        <Plus size={18} /> Novo Álbum
                    </button>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-700">
                                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Álbum</th>
                                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Descrição</th>
                                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Fotos</th>
                                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Data</th>
                                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentAlbums.map((album) => (
                                <tr key={album.id} className="border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-600 bg-slate-100 flex-shrink-0">
                                                {album.images.length > 0 ? (
                                                    <img src={album.images[0].imageUrl} alt={album.title} className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-slate-400"><ImageIcon size={20} /></div>
                                                )}
                                            </div>
                                            <div className="font-bold text-slate-900 dark:text-white uppercase text-sm tracking-tight">{album.title}</div>
                                        </div>
                                    </td>
                                    <td className="p-4 text-xs text-slate-600 dark:text-slate-300 line-clamp-2 max-w-xs">{album.description || '-'}</td>
                                    <td className="p-4">
                                        <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-bold text-slate-600 dark:text-slate-300">
                                            {album.images.length} fotos
                                        </span>
                                    </td>
                                    <td className="p-4 text-xs text-slate-500">{new Date(album.createdAt).toLocaleDateString()}</td>
                                    <td className="p-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => handleOpenEdit(album)}
                                                className="p-2 text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/10 rounded-lg transition-all"
                                                title="Editar"
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                            <button
                                                onClick={() => {
                                                    if (window.confirm('Tem certeza que deseja remover este álbum?')) {
                                                        deleteAlbum(album.id);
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
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white dark:bg-slate-800 rounded-xl max-w-2xl w-full shadow-2xl max-h-[90vh] border border-slate-100 dark:border-slate-700 flex flex-col">
                        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{editingId ? 'Editar Álbum' : 'Novo Álbum'}</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
                            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Título do Álbum</label>
                                    <input
                                        className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
                                        value={formData.title}
                                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                                        required
                                        placeholder="Ex: Acampamento de Jovens 2024"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Descrição</label>
                                    <textarea
                                        className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none h-20 resize-none"
                                        value={formData.description || ''}
                                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                                        placeholder="Breve descrição sobre o álbum..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Adicionar Fotos (Máximo 5MB cada)</label>
                                    <div className="flex gap-2 items-center mb-4">
                                        <label className="flex-1 cursor-pointer bg-slate-50 dark:bg-slate-700 border-2 border-dashed border-slate-200 dark:border-slate-600 rounded-lg p-6 flex flex-col items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors">
                                            <Upload className="text-slate-400" size={32} />
                                            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Clique para fazer upload ou arraste as fotos</span>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                multiple
                                                onChange={handleImageChange}
                                                className="hidden"
                                            />
                                        </label>
                                    </div>

                                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                                        {formData.images?.map((img, idx) => (
                                            <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-slate-200 group">
                                                <img src={img.imageUrl} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                                                <button
                                                    type="button"
                                                    onClick={() => removeImage(idx)}
                                                    className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 p-6 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">Cancelar</button>
                                <button type="submit" className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-bold flex items-center gap-2 shadow-lg transition-transform active:scale-95"><CheckCircle size={20} /> Salvar Álbum</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
