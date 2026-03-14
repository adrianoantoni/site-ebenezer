import React, { useState, useEffect } from 'react';
import { useApp } from '../../hooks/useApp';
import { Save, Plus, Trash2, Clock, Image as ImageIcon, RotateCcw } from 'lucide-react';
import { SiteSettings, ServiceTime } from '../../types';

export const AdminSettings: React.FC = () => {
  const { siteSettings, updateSiteSettings, resetAllData, loading } = useApp();
  const [formData, setFormData] = useState<SiteSettings>(siteSettings);
  const [newSchedule, setNewSchedule] = useState<ServiceTime>({ id: '', day: 'Domingo', time: '09:00', description: '' });

  // Sync state when context updates, BUT only if not loading to avoid initial race conditions
  useEffect(() => {
    if (!loading) {
      setFormData(siteSettings);
    }
  }, [siteSettings, loading]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings(formData);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'logoUrl' | 'heroImageUrl') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, [field]: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  // Schedule Logic
  const handleAddSchedule = () => {
    if (newSchedule.description) {
      setFormData({
        ...formData,
        serviceTimes: [...formData.serviceTimes, { ...newSchedule, id: Math.random().toString(36).substr(2, 9) }]
      });
      setNewSchedule({ id: '', day: 'Domingo', time: '09:00', description: '' });
    }
  };

  const handleRemoveSchedule = (id: string) => {
    setFormData({
      ...formData,
      serviceTimes: formData.serviceTimes.filter(s => s.id !== id)
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Configurações Gerais</h1>
          <p className="text-slate-500 dark:text-slate-400">Gerencie as informações principais e horários de culto.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* General Info */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-700 pb-2">Informações da Igreja</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Nome da Igreja</label>
              <input
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none transition-colors"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Subtítulo (Tipo de Igreja)</label>
              <input
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none transition-colors"
                placeholder="Ex: Igreja Cristã"
                value={formData.subtitle || ''}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Título do Painel (Sufixo)</label>
              <input
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none transition-colors"
                placeholder="Ex: ADMIN"
                value={formData.adminSuffix || ''}
                onChange={(e) => setFormData({ ...formData, adminSuffix: e.target.value })}
              />
            </div>

            <div className="border border-slate-200 dark:border-slate-600 p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50">
              <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300">Logo do Site</label>
              <div className="flex items-center gap-4">
                {formData.logoUrl ? (
                  <div className="w-16 h-16 bg-white dark:bg-slate-800 border dark:border-slate-600 rounded-lg flex items-center justify-center p-1 relative group">
                    <img src={formData.logoUrl} alt="Logo" className="max-w-full max-h-full object-contain" />
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, logoUrl: '' })}
                      className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ) : (
                  <div className="w-16 h-16 bg-white dark:bg-slate-800 border border-dashed border-slate-300 dark:border-slate-600 rounded-lg flex items-center justify-center text-slate-300 dark:text-slate-500">
                    <ImageIcon size={24} />
                  </div>
                )}
                <div className="flex-1">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, 'logoUrl')}
                    className="block w-full text-sm text-slate-500 dark:text-slate-400
                        file:mr-4 file:py-2 file:px-4
                        file:rounded-full file:border-0
                        file:text-sm file:font-semibold
                        file:bg-primary-50 file:text-primary-700
                        dark:file:bg-slate-600 dark:file:text-white
                        hover:file:bg-primary-100 dark:hover:file:bg-slate-500"
                  />
                </div>
              </div>
            </div>

            <div className="border border-slate-200 dark:border-slate-600 p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 md:col-span-2">
              <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300">Imagem de Capa (Página Inicial)</label>
              {formData.heroImageUrl && (
                <div className="w-full h-40 bg-slate-900 rounded-lg overflow-hidden mb-3 relative group">
                  <img src={formData.heroImageUrl} alt="Hero" className="w-full h-full object-cover opacity-80" />
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, heroImageUrl: '' })}
                    className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageChange(e, 'heroImageUrl')}
                className="block w-full text-sm text-slate-500 dark:text-slate-400
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-primary-50 file:text-primary-700
                    dark:file:bg-slate-600 dark:file:text-white
                    hover:file:bg-primary-100 dark:hover:file:bg-slate-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Email de Contato</label>
              <input
                className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Telefone</label>
              <input
                className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Endereço Completo</label>
              <input
                className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white"
                value={formData.address}
                onChange={e => setFormData({ ...formData, address: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Schedule */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-700 pb-2">Horários de Culto</h2>

          <div className="mb-6 space-y-3">
            {formData.serviceTimes.map((item) => (
              <div key={item.id} className="flex items-center justify-between bg-slate-50 dark:bg-slate-700/50 p-3 rounded-lg border border-slate-200 dark:border-slate-600">
                <div className="flex items-center gap-4">
                  <div className="bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 p-2 rounded-full">
                    <Clock size={16} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">{item.day} às {item.time}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.description}</p>
                  </div>
                </div>
                <button type="button" onClick={() => handleRemoveSchedule(item.id)} className="text-slate-400 hover:text-red-500">
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row gap-3 items-end bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg">
            <div className="flex-1 w-full">
              <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">Dia</label>
              <select
                className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white"
                value={newSchedule.day}
                onChange={e => setNewSchedule({ ...newSchedule, day: e.target.value })}
              >
                {['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'].map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div className="w-full md:w-32">
              <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">Hora</label>
              <input
                type="time"
                className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white"
                value={newSchedule.time}
                onChange={e => setNewSchedule({ ...newSchedule, time: e.target.value })}
              />
            </div>
            <div className="flex-[2] w-full">
              <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">Descrição</label>
              <input
                className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white"
                placeholder="Ex: Culto de Jovens"
                value={newSchedule.description}
                onChange={e => setNewSchedule({ ...newSchedule, description: e.target.value })}
              />
            </div>
            <button type="button" onClick={handleAddSchedule} className="bg-emerald-600 text-white p-2 rounded-lg hover:bg-emerald-700 w-full md:w-auto flex justify-center">
              <Plus size={20} />
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between pt-4 gap-4">
          <button
            type="button"
            onClick={resetAllData}
            className="px-6 py-3 border border-red-200 text-red-600 dark:text-red-400 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <RotateCcw size={18} /> Resetar Banco de Dados
          </button>
          <button type="submit" className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all">
            <Save size={18} /> Salvar Alterações
          </button>
        </div>
      </form>
    </div>
  );
};