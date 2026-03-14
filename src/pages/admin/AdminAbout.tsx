import React, { useState, useEffect } from 'react';
import { useApp } from '../../hooks/useApp';
import { Save, Plus, Trash2, Info, Upload, CheckCircle } from 'lucide-react';

import { SiteSettings, Leader } from '../../types';

export const AdminAbout: React.FC = () => {
  const { siteSettings, updateSiteSettings } = useApp();
  const [formData, setFormData] = useState<SiteSettings>(siteSettings);

  // State for new leader
  const [newLeader, setNewLeader] = useState<Partial<Leader>>({ name: '', role: '', imageUrl: '' });

  // Update local state when context changes (e.g. initial load)
  useEffect(() => {
    setFormData(siteSettings);
  }, [siteSettings]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings(formData);
  };

  // Leader Logic
  const handleLeaderImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewLeader({ ...newLeader, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddLeader = () => {
    if (newLeader.name && newLeader.role) {
      const leader: Leader = {
        id: Math.random().toString(36).substr(2, 9),
        name: newLeader.name,
        role: newLeader.role,
        imageUrl: newLeader.imageUrl || 'https://picsum.photos/300/300'
      };
      setFormData({
        ...formData,
        leaders: [...(formData.leaders || []), leader]
      });
      setNewLeader({ name: '', role: '', imageUrl: '' });
    }
  };

  const handleRemoveLeader = (id: string) => {
    setFormData({
      ...formData,
      leaders: formData.leaders.filter(l => l.id !== id)
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gerenciar Página "Sobre Nós"</h1>
          <p className="text-slate-500">Edite a história, missão, visão e equipe de liderança da igreja.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* Mission, Vision, History */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-4 border-b pb-2">
            <Info className="text-primary-600" size={20} />
            <h2 className="text-lg font-bold text-slate-900">Conteúdo Institucional</h2>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Nossa História</label>
              <p className="text-xs text-slate-500 mb-2">Descreva como a igreja começou e sua trajetória até hoje.</p>
              <textarea
                className="w-full p-4 border rounded-lg h-40 focus:ring-2 focus:ring-primary-500 outline-none"
                value={formData.history}
                onChange={e => setFormData({ ...formData, history: e.target.value })}
                placeholder="Digite a história da igreja aqui..."
              ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <label className="block text-sm font-bold text-slate-700 mb-2">Nossa Missão</label>
                <textarea
                  className="w-full p-3 border rounded-lg h-32 focus:ring-2 focus:ring-primary-500 outline-none"
                  value={formData.mission}
                  onChange={e => setFormData({ ...formData, mission: e.target.value })}
                  placeholder="Qual é o propósito fundamental da igreja?"
                ></textarea>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <label className="block text-sm font-bold text-slate-700 mb-2">Nossa Visão</label>
                <textarea
                  className="w-full p-3 border rounded-lg h-32 focus:ring-2 focus:ring-primary-500 outline-none"
                  value={formData.vision}
                  onChange={e => setFormData({ ...formData, vision: e.target.value })}
                  placeholder="Onde a igreja quer chegar no futuro?"
                ></textarea>
              </div>
            </div>
          </div>
        </div>

        {/* Leadership Management */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">Nossa Liderança</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {formData.leaders && formData.leaders.map((leader) => (
              <div key={leader.id} className="relative bg-slate-50 rounded-lg p-4 border border-slate-200 flex flex-col items-center text-center group">
                <button
                  type="button"
                  onClick={() => handleRemoveLeader(leader.id)}
                  className="absolute top-2 right-2 bg-white text-red-500 p-1 rounded-full shadow-sm hover:bg-red-50 border border-slate-100"
                  title="Remover Líder"
                >
                  <Trash2 size={16} />
                </button>
                <img src={leader.imageUrl} alt={leader.name} className="w-24 h-24 rounded-full object-cover mb-3 border-4 border-white shadow-sm" />
                <h4 className="font-bold text-slate-900 text-lg">{leader.name}</h4>
                <p className="text-sm text-primary-600 font-semibold">{leader.role}</p>
              </div>
            ))}
            {(!formData.leaders || formData.leaders.length === 0) && (
              <div className="col-span-full py-8 text-center text-slate-400 border-2 border-dashed border-slate-200 rounded-lg">
                Nenhum líder cadastrado. Adicione abaixo.
              </div>
            )}
          </div>

          <div className="bg-blue-50/50 p-6 rounded-xl border border-blue-100">
            <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
              <Plus size={16} className="text-primary-600" /> Adicionar Novo Líder
            </h3>
            <div className="flex flex-col md:flex-row gap-4 items-end">
              <div className="w-full md:flex-[2]">
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Nome Completo</label>
                <input
                  className="w-full p-2 border rounded-lg bg-white"
                  value={newLeader.name}
                  onChange={e => setNewLeader({ ...newLeader, name: e.target.value })}
                  placeholder="Ex: Pastor João Silva"
                />
              </div>
              <div className="w-full md:flex-[2]">
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Cargo/Função</label>
                <input
                  className="w-full p-2 border rounded-lg bg-white"
                  value={newLeader.role}
                  onChange={e => setNewLeader({ ...newLeader, role: e.target.value })}
                  placeholder="Ex: Pastor Sênior"
                />
              </div>
              <div className="w-full md:flex-[2]">
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Foto</label>
                <div className="flex gap-2">
                  {newLeader.imageUrl && (
                    <img src={newLeader.imageUrl} className="w-10 h-10 rounded object-cover border border-slate-200" alt="Preview" />
                  )}
                  <div className="relative flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLeaderImageChange}
                      className="w-full text-xs text-slate-500 file:mr-2 file:py-2 file:px-3 file:rounded-md file:border-0 file:bg-white file:text-primary-700 hover:file:bg-slate-100 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleAddLeader}
                className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 flex items-center gap-2 font-medium shadow-sm transition-colors"
              >
                <CheckCircle size={18} /> Adicionar
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button type="submit" className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 font-bold flex items-center gap-2 shadow-lg hover:shadow-xl transition-all">
            <Save size={18} /> Salvar Alterações
          </button>
        </div>
      </form>
    </div>
  );
};