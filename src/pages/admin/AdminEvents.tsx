import React, { useState, useEffect } from 'react';
import { useApp } from '../../hooks/useApp';
import {
  Plus, Trash2, Calendar, MapPin, Clock, Edit2, Eye,
  Search, ChevronLeft, ChevronRight, CheckCircle,
  Map, Printer, Users as UsersIcon, X, Check, XCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Event, EventRegistration } from '../../types';

const ITEMS_PER_PAGE = 10;

export const AdminEvents: React.FC = () => {
  const { events, addEvent, updateEvent, deleteEvent, showNotification } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRegModalOpen, setIsRegModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [registrations, setRegistrations] = useState<EventRegistration[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState<Partial<Event>>({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    imageUrl: '',
    type: 'default',
    maxCapacity: undefined
  });

  // Filter and Paginate
  const filteredEvents = events.filter(e =>
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredEvents.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentEvents = filteredEvents.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleOpenCreate = () => {
    setEditingId(null);
    setFormData({
      title: '', description: '', date: '', time: '',
      location: '', imageUrl: '', type: 'default', maxCapacity: undefined
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (event: Event) => {
    setEditingId(event.id);
    setFormData({ ...event });
    setIsModalOpen(true);
  };

  const fetchRegistrations = async (eventId: string) => {
    try {
      const token = localStorage.getItem('ecclesia_token');
      const res = await fetch(`/api/registrations/event/${eventId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setRegistrations(await res.json());
      }
    } catch (error) {
      console.error('Error fetching registrations:', error);
    }
  };

  const handleViewRegistrations = (event: Event) => {
    setSelectedEvent(event);
    fetchRegistrations(event.id);
    setIsRegModalOpen(true);
  };

  const handleUpdateRegStatus = async (regId: string, status: string) => {
    try {
      const token = localStorage.getItem('ecclesia_token');
      const res = await fetch(`/api/registrations/${regId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok && selectedEvent) {
        fetchRegistrations(selectedEvent.id);
        showNotification('success', `Status atualizado para ${status === 'approved' ? 'Aprovado' : 'Rejeitado'}`);
      }
    } catch (error) {
      showNotification('error', 'Erro ao atualizar status');
    }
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.date) {
      if (editingId) {
        updateEvent(editingId, formData);
      } else {
        addEvent({
          title: formData.title!,
          description: formData.description || '',
          date: formData.date!,
          time: formData.time || '19:00',
          location: formData.location || 'Templo',
          imageUrl: formData.imageUrl || 'https://picsum.photos/600/400',
          type: formData.type as 'default' | 'excursion' || 'default',
          maxCapacity: formData.maxCapacity,
          likes: 0,
          loves: 0
        });
      }
      setIsModalOpen(false);
    }
  };

  const handlePrintList = () => {
    const approved = registrations.filter(r => r.status === 'approved');
    const printWindow = window.open('', '_blank');
    if (printWindow && selectedEvent) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Lista de Participantes - ${selectedEvent.title}</title>
            <style>
              body { font-family: sans-serif; padding: 40px; }
              h1 { color: #333; margin-bottom: 5px; }
              p { margin-bottom: 20px; color: #666; }
              table { width: 100%; border-collapse: collapse; margin-top: 20px; }
              th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
              th { bg-color: #f5f5f5; }
              .footer { margin-top: 40px; font-size: 12px; color: #999; }
            </style>
          </head>
          <body>
            <h1>Lista de Participantes - ${selectedEvent.title}</h1>
            <p>Data: ${new Date(selectedEvent.date).toLocaleDateString()} | Total Confirmados: ${approved.length}</p>
            <table>
              <thead>
                <tr>
                  <th>Nº</th>
                  <th>Nome Completo</th>
                  <th>Telefone</th>
                  <th>Cód. Depósito</th>
                  <th>Assinatura</th>
                </tr>
              </thead>
              <tbody>
                ${approved.map((r, i) => `
                  <tr>
                    <td>${i + 1}</td>
                    <td>${r.name}</td>
                    <td>${r.phone}</td>
                    <td>${r.depositCode}</td>
                    <td>_______________________</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
            <div class="footer">Gerado em ${new Date().toLocaleString()} - Sistema Ecclesia</div>
            <script>window.print();</script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Gerenciar Eventos</h1>
          <p className="text-slate-500 dark:text-slate-400">Organize a agenda e as inscrições da igreja.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Buscar eventos..."
              className="pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-primary-500 transition-all w-64 text-sm"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={handleOpenCreate}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-lg shadow-emerald-900/20 font-bold"
          >
            <Plus size={18} /> Novo Evento
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-700">
                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Evento</th>
                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Tipo</th>
                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Data/Hora</th>
                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Local</th>
                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {currentEvents.map((event) => (
                <tr key={event.id} className="border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 border border-slate-100 dark:border-slate-700">
                        <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover" />
                      </div>
                      <span className="font-bold text-slate-900 dark:text-white uppercase text-sm tracking-tight">{event.title}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${event.type === 'excursion'
                      ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                      : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                      }`}>
                      {event.type === 'excursion' ? 'Excursão' : 'Geral'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="text-sm">
                      <div className="text-slate-900 dark:text-slate-200 font-bold uppercase">{new Date(event.date).toLocaleDateString('pt-BR')}</div>
                      <div className="text-slate-500 dark:text-slate-400 text-[10px] font-bold">{event.time}</div>
                    </div>
                  </td>
                  <td className="p-4 text-xs font-medium text-slate-600 dark:text-slate-300">{event.location}</td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      {event.type === 'excursion' && (
                        <button
                          onClick={() => handleViewRegistrations(event)}
                          className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/10 rounded-lg transition-all flex items-center gap-1 text-[10px] font-black uppercase tracking-tighter"
                          title="Inscrições"
                        >
                          <UsersIcon size={16} /> Inscritos
                        </button>
                      )}
                      <button
                        onClick={() => handleOpenEdit(event)}
                        className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/10 rounded-lg transition-all"
                        title="Editar"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => { if (window.confirm('Excluir este evento?')) deleteEvent(event.id) }}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-all"
                        title="Excluir"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredEvents.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-20 text-center text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-900/20">
                    <div className="flex flex-col items-center gap-3">
                      <Calendar size={48} className="text-slate-300 dark:text-slate-700" />
                      <div>
                        <p className="font-bold">Nenhum evento encontrado.</p>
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
        {filteredEvents.length > 0 && (
          <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs font-medium text-slate-500">
              Mostrando <span className="text-slate-900 dark:text-slate-300">{startIndex + 1}</span> a <span className="text-slate-900 dark:text-slate-300">{Math.min(startIndex + ITEMS_PER_PAGE, filteredEvents.length)}</span> de <span className="text-slate-900 dark:text-slate-300">{filteredEvents.length}</span> eventos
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

      {/* Event Create/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white uppercase tracking-tight">{editingId ? 'Editar Evento' : 'Novo Evento'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="overflow-y-auto p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">Título do Evento</label>
                  <input
                    className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    required
                    placeholder="Ex: Culto da Vitória"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">Tipo de Evento</label>
                  <select
                    className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                    value={formData.type}
                    onChange={e => setFormData({ ...formData, type: e.target.value as any })}
                  >
                    <option value="default">Geral / Litúrgico</option>
                    <option value="excursion">Escursão / Viagem</option>
                  </select>
                </div>

                {formData.type === 'excursion' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">Capacidade Máxima</label>
                    <input
                      type="number"
                      className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                      value={formData.maxCapacity || ''}
                      onChange={e => setFormData({ ...formData, maxCapacity: parseInt(e.target.value) || undefined })}
                      placeholder="Sem limite"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">Data</label>
                  <input
                    type="date"
                    className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                    value={formData.date}
                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">Horário</label>
                  <input
                    type="time"
                    className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                    value={formData.time}
                    onChange={e => setFormData({ ...formData, time: e.target.value })}
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">Local / Ponto de Encontro</label>
                  <input
                    className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                    value={formData.location}
                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Ex: Templo Central ou Praça principal"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">Descrição</label>
                  <textarea
                    className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none h-32 transition-all resize-none"
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Detalhes sobre o evento ou roteiro da excursão..."
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">Imagem de Capa</label>
                  <div className="flex flex-col gap-4">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 dark:file:bg-slate-700 dark:file:text-white"
                    />
                    {formData.imageUrl && (
                      <div className="h-40 w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                        <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-6 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl font-bold transition-all">Cancelar</button>
                <button type="submit" className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-lg shadow-emerald-900/20 active:scale-95 transition-all">Salvar Evento</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Registrations Modal */}
      {isRegModalOpen && selectedEvent && (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-4xl w-full shadow-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-emerald-50 dark:bg-emerald-900/10">
              <div>
                <h2 className="text-xl font-bold text-emerald-900 dark:text-emerald-100 uppercase tracking-tight">Inscritos - {selectedEvent.title}</h2>
                <p className="text-xs text-emerald-600 font-bold uppercase tracking-widest mt-1">{registrations.length} pessoas interessadas</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrintList}
                  className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-700 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 rounded-lg text-xs font-bold hover:bg-emerald-50 transition-all"
                >
                  <Printer size={16} /> Imprimir Lista
                </button>
                <button onClick={() => setIsRegModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"><X size={24} /></button>
              </div>
            </div>

            <div className="overflow-y-auto flex-1">
              <table className="w-full text-left">
                <thead className="sticky top-0 bg-slate-50 dark:bg-slate-900 z-10">
                  <tr className="border-b border-slate-100 dark:border-slate-700">
                    <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500">Inscrito</th>
                    <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500">Contato</th>
                    <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500">Pagamento</th>
                    <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                    <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
                  {registrations.map(reg => (
                    <tr key={reg.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="p-4">
                        <div className="font-bold text-slate-900 dark:text-white uppercase text-sm">{reg.name}</div>
                        {reg.guardianName && <div className="text-[10px] text-slate-500 font-bold">RESP: {reg.guardianName}</div>}
                      </td>
                      <td className="p-4 text-xs">
                        <div className="text-slate-600 dark:text-slate-300 font-medium">{reg.phone}</div>
                        <div className="text-slate-400">{reg.email || 'N/A'}</div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <a href={reg.paymentProofUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-700 overflow-hidden border border-slate-200 dark:border-slate-600 flex-shrink-0 group relative cursor-pointer">
                            <img src={reg.paymentProofUrl} alt="Comprovativo" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"><Eye size={12} className="text-white" /></div>
                          </a>
                          <div className="text-[10px] font-bold text-slate-500 uppercase">Cód: {reg.depositCode}</div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${reg.status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                          reg.status === 'rejected' ? 'bg-red-100 text-red-700' :
                            'bg-amber-100 text-amber-700'
                          }`}>
                          {reg.status === 'approved' ? 'Confirmado' : reg.status === 'rejected' ? 'Recusado' : 'Pendente'}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-1">
                          {reg.status !== 'approved' && (
                            <button onClick={() => handleUpdateRegStatus(reg.id, 'approved')} className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded" title="Aprovar"><Check size={18} /></button>
                          )}
                          {reg.status !== 'rejected' && (
                            <button onClick={() => handleUpdateRegStatus(reg.id, 'rejected')} className="p-1.5 text-red-500 hover:bg-red-50 rounded" title="Rejeitar"><XCircle size={18} /></button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {registrations.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-10 text-center text-slate-400 italic">Nenhuma inscrição até o momento.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 tracking-wider">ECCLESIA EVENT SYSTEM</span>
              <button onClick={() => setIsRegModalOpen(false)} className="px-5 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold shadow-lg">Fechar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};