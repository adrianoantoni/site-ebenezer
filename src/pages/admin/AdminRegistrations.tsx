import React, { useState, useEffect } from 'react';
import { useApp } from '../../hooks/useApp';
import {
    Printer, Map, Users, Search, ChevronRight, FileText,
    Eye, Check, XCircle, X, ExternalLink, RefreshCcw
} from 'lucide-react';
import { Event, EventRegistration } from '../../types';

export const AdminRegistrations: React.FC = () => {
    const { events, showNotification } = useApp();
    const [searchTerm, setSearchTerm] = useState('');
    const [registrationsMap, setRegistrationsMap] = useState<Record<string, EventRegistration[]>>({});
    const [loading, setLoading] = useState<Record<string, boolean>>({});

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    // Modal states
    const [isRegModalOpen, setIsRegModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    const [modalRegistrations, setModalRegistrations] = useState<EventRegistration[]>([]);

    // Filter only excursion events
    const filteredExcursions = events.filter(e =>
        e.type === 'excursion' &&
        (e.title.toLowerCase().includes(searchTerm.toLowerCase()) || e.location.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    // Pagination logic
    const totalPages = Math.ceil(filteredExcursions.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentExcursions = filteredExcursions.slice(startIndex, startIndex + itemsPerPage);

    // Reset to page 1 when searching
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    const fetchRegistrations = async (eventId: string, isForModal = false) => {
        if (!isForModal && registrationsMap[eventId]) return registrationsMap[eventId];

        setLoading(prev => ({ ...prev, [eventId]: true }));
        try {
            const token = localStorage.getItem('ecclesia_token');
            const res = await fetch(`/api/registrations/event/${eventId}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                const data = (await res.json()) as EventRegistration[];
                // Sort alphabetically by name
                data.sort((a, b) => a.name.localeCompare(b.name));
                if (isForModal) {
                    setModalRegistrations(data);
                }
                setRegistrationsMap(prev => ({ ...prev, [eventId]: data }));
                return data;
            } else {
                console.error(`❌ Failed to load regs for ${eventId}: ${res.status}`);
            }
        } catch (error) {
            console.error('Error fetching registrations:', error);
        } finally {
            setLoading(prev => ({ ...prev, [eventId]: false }));
        }
        return [];
    };

    const handleOpenManagement = (event: Event) => {
        setSelectedEvent(event);
        const currentRegs = [...(registrationsMap[event.id] || event.registrations || [])].sort((a, b) => a.name.localeCompare(b.name));
        setModalRegistrations(currentRegs);
        fetchRegistrations(event.id, true);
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
                fetchRegistrations(selectedEvent.id, true);
                showNotification('success', `Status atualizado para ${status === 'approved' ? 'Aprovado' : 'Rejeitado'}`);
            }
        } catch (error) {
            showNotification('error', 'Erro ao atualizar status');
        }
    };

    const handlePrint = async (event: Event) => {
        let regs = registrationsMap[event.id] || event.registrations;
        if (!regs || regs.length === 0) {
            regs = await fetchRegistrations(event.id);
        }

        const approved = regs
            .filter(r => r.status === 'approved')
            .sort((a, b) => a.name.localeCompare(b.name));

        if (approved.length === 0) {
            showNotification('error', 'Nesta lista não existem participantes com pagamento confirmado para imprimir.');
            return;
        }

        const printWindow = window.open('', '_blank');
        if (printWindow) {
            printWindow.document.write(`
        <html>
          <head>
            <title>Lista de Presença - ${event.title}</title>
            <style>
              body { font-family: sans-serif; padding: 40px; color: #1e293b; }
              .header { border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 30px; }
              h1 { margin: 0; font-size: 24px; color: #0f172a; }
              .meta { font-size: 14px; color: #64748b; margin-top: 8px; font-weight: bold; }
              table { width: 100%; border-collapse: collapse; margin-top: 20px; }
              th, td { border: 1px solid #e2e8f0; padding: 12px; text-align: left; font-size: 13px; }
              th { background-color: #f8fafc; color: #475569; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; }
              .footer { margin-top: 40px; font-size: 11px; color: #94a3b8; text-align: center; border-top: 1px solid #f1f5f9; padding-top: 20px; }
              .signature { width: 150px; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>LISTA DE PRESENÇA: ${event.title}</h1>
              <div class="meta">
                DATA: ${new Date(event.date).toLocaleDateString()} | LOCAL: ${event.location} | PARTICIPANTES: ${approved.length}
              </div>
            </div>
            <table>
              <thead>
                <tr>
                  <th style="width: 40px">Nº</th>
                  <th>NOME DO PARTICIPANTE</th>
                  <th style="width: 120px">TELEFONE</th>
                  <th style="width: 120px">CÓD. PAGAMENTO</th>
                  <th class="signature">ASSINATURA</th>
                </tr>
              </thead>
              <tbody>
                ${approved.map((r, i) => `
                  <tr>
                    <td>${i + 1}</td>
                    <td style="font-weight: 600">${r.name.toUpperCase()}</td>
                    <td>${r.phone}</td>
                    <td style="font-family: monospace">${r.depositCode}</td>
                    <td>_______________________</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
            <div class="footer">Documento gerado pelo Sistema Ecclesia em ${new Date().toLocaleString()} - Confirmação de Pagamento Obrigatória.</div>
            <script>window.print();</script>
          </body>
        </html>
      `);
            printWindow.document.close();
        }
    };

    const [showScrollTop, setShowScrollTop] = useState(false);

    // Scroll to Top logic
    useEffect(() => {
        const handleScroll = () => setShowScrollTop(window.scrollY > 400);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    // Pre-fetch counts on load
    useEffect(() => {
        if (events.length > 0) {
            filteredExcursions.forEach(e => {
                fetchRegistrations(e.id);
            });
        }
    }, [events.length, searchTerm]);

    return (
        <div className="relative space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Map className="text-primary-600" /> Listas de Excursão
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">Página centralizada para gerenciar pagamentos e imprimir listas.</p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => filteredExcursions.forEach(e => fetchRegistrations(e.id, false))}
                        className="p-2 text-slate-400 hover:text-primary-600 transition-colors"
                        title="Atualizar Dados"
                    >
                        <RefreshCcw size={18} />
                    </button>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Buscar excursão..."
                            className="pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-primary-500 transition-all w-64 text-sm"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-700">
                                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Excursão / Evento</th>
                                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Data</th>
                                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Status das Inscrições</th>
                                <th className="p-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentExcursions.map((event) => {
                                const regs = registrationsMap[event.id] || event.registrations || [];
                                const approved = regs.filter(r => r.status === 'approved').length;
                                const pending = regs.filter(r => r.status === 'pending').length;
                                const rejected = regs.filter(r => r.status === 'rejected').length;

                                return (
                                    <tr key={event.id} className="border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600">
                                                    <Map size={20} />
                                                </div>
                                                <div>
                                                    <div className="font-bold text-slate-900 dark:text-white uppercase text-sm tracking-tight">{event.title}</div>
                                                    <div className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">{event.location}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="text-sm font-bold text-slate-700 dark:text-slate-200">
                                                {new Date(event.date).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <div className="px-2 py-1 rounded bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 text-center min-w-[50px]" title="Pagamentos Confirmados">
                                                    <div className="text-[10px] font-black text-emerald-600 dark:text-emerald-400">OK</div>
                                                    <div className="text-sm font-bold text-emerald-700 dark:text-emerald-300">{approved}</div>
                                                </div>
                                                <div className="px-2 py-1 rounded bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800 text-center min-w-[50px]" title="Aguardando Confirmação">
                                                    <div className="text-[10px] font-black text-amber-600 dark:text-amber-400">WAIT</div>
                                                    <div className="text-sm font-bold text-amber-700 dark:text-amber-300">{pending}</div>
                                                </div>
                                                <div className="px-2 py-1 rounded bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 text-center min-w-[50px]" title="Recusados / Cancelados">
                                                    <div className="text-[10px] font-black text-red-600 dark:text-red-400">OFF</div>
                                                    <div className="text-sm font-bold text-red-700 dark:text-red-300">{rejected}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => handleOpenManagement(event)}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-600 transition-all shadow-sm"
                                                >
                                                    <Users size={14} className="text-primary-500" /> Detalhes
                                                </button>
                                                <button
                                                    onClick={() => handlePrint(event)}
                                                    disabled={approved === 0 || loading[event.id]}
                                                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-md
                                                        ${approved > 0
                                                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-900/20 border-b-2 border-emerald-800'
                                                            : 'bg-slate-100 text-slate-400 cursor-not-allowed dark:bg-slate-700 dark:text-slate-500 border-none'}
                                                    `}
                                                    title="Imprimir lista de passageiros aprovados"
                                                >
                                                    <Printer size={16} />
                                                    <span>Imprimir Lista</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                            {filteredExcursions.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="p-20 text-center text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-900/20">
                                        <div className="flex flex-col items-center gap-3">
                                            <FileText size={48} className="text-slate-300 dark:text-slate-700" />
                                            <div>
                                                <p className="font-bold">Nenhuma excursão encontrada.</p>
                                                <p className="text-sm">Certifique-se de que existem eventos marcados como "Excursão".</p>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Controls */}
                {filteredExcursions.length > 0 && (
                    <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="text-xs font-medium text-slate-500">
                            Mostrando <span className="text-slate-900 dark:text-slate-300">{startIndex + 1}</span> a <span className="text-slate-900 dark:text-slate-300">{Math.min(startIndex + itemsPerPage, filteredExcursions.length)}</span> de <span className="text-slate-900 dark:text-slate-300">{filteredExcursions.length}</span> excursões
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="flex items-center gap-1 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                            >
                                <ChevronRight className="rotate-180" size={14} /> Ant.
                            </button>

                            <div className="flex items-center gap-1">
                                {[...Array(totalPages)].map((_, i) => (
                                    <button
                                        key={i + 1}
                                        onClick={() => setCurrentPage(i + 1)}
                                        className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${currentPage === i + 1
                                            ? 'bg-primary-600 text-white shadow-lg shadow-primary-900/20 px-2'
                                            : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
                                            }`}
                                    >
                                        {i + 1}
                                    </button>
                                ))}
                            </div>

                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages || totalPages === 0}
                                className="flex items-center gap-1 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                            >
                                Próx. <ChevronRight size={14} />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Scroll to Top Button */}
            {showScrollTop && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 p-4 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-2xl shadow-primary-900/40 transition-all active:scale-90 animate-bounce z-[100]"
                    title="Voltar ao Topo"
                >
                    <ChevronRight size={24} className="-rotate-90" />
                </button>
            )}

            {/* Management Modal */}
            {isRegModalOpen && selectedEvent && (
                <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-4xl w-full shadow-2xl max-h-[90vh] overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white uppercase tracking-tight">Gerenciar Pagamentos</h2>
                                <p className="text-xs text-primary-600 font-bold uppercase tracking-widest mt-1">{selectedEvent.title}</p>
                            </div>
                            <button onClick={() => setIsRegModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"><X size={24} /></button>
                        </div>

                        <div className="overflow-y-auto flex-1 p-6 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-slate-100 dark:border-slate-700">
                                        <th className="pb-4 text-xs font-bold uppercase tracking-wider text-slate-500">Participante</th>
                                        <th className="pb-4 text-xs font-bold uppercase tracking-wider text-slate-500">Contato / Email</th>
                                        <th className="pb-4 text-xs font-bold uppercase tracking-wider text-slate-500">Pagamento</th>
                                        <th className="pb-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Ação</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
                                    {modalRegistrations.map(reg => (
                                        <tr key={reg.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                                            <td className="py-4">
                                                <div className="font-bold text-slate-900 dark:text-white text-sm uppercase">{reg.name}</div>
                                                {reg.guardianName && <div className="text-[10px] text-slate-500 font-bold italic">Resp: {reg.guardianName}</div>}
                                            </td>
                                            <td className="py-4 text-xs">
                                                <div className="text-slate-700 dark:text-slate-200">{reg.phone}</div>
                                                <div className="text-slate-400">{reg.email || 'Não informado'}</div>
                                            </td>
                                            <td className="py-4">
                                                <div className="flex items-center gap-3">
                                                    <a href={reg.paymentProofUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center group overflow-hidden relative">
                                                        <img src={reg.paymentProofUrl} alt="Proof" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"><ExternalLink size={12} className="text-white" /></div>
                                                    </a>
                                                    <div>
                                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">CÓDIGO</div>
                                                        <div className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">{reg.depositCode}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 text-right">
                                                <div className="flex justify-end gap-2">
                                                    {reg.status !== 'approved' && (
                                                        <button
                                                            onClick={() => handleUpdateRegStatus(reg.id, 'approved')}
                                                            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-[10px] font-black uppercase hover:bg-emerald-100 transition-colors"
                                                        >
                                                            <Check size={14} /> Aprovar
                                                        </button>
                                                    )}
                                                    {reg.status !== 'rejected' && (
                                                        <button
                                                            onClick={() => handleUpdateRegStatus(reg.id, 'rejected')}
                                                            className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-[10px] font-black uppercase hover:bg-red-100 transition-colors"
                                                        >
                                                            <XCircle size={14} /> Rejeitar
                                                        </button>
                                                    )}
                                                    {reg.status === 'approved' && (
                                                        <div className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-[10px] font-black uppercase flex items-center gap-1.5 shadow-sm shadow-emerald-900/20">
                                                            <Check size={14} /> Confirmado
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {modalRegistrations.length === 0 && (
                                        <tr>
                                            <td colSpan={4} className="py-12 text-center text-slate-400 italic text-sm">Nenhuma inscrição encontrada para esta excursão.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="p-6 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
                            <div className="flex gap-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Aprovado</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Pendente</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Rejeitado</span>
                                </div>
                            </div>
                            <button onClick={() => setIsRegModalOpen(false)} className="px-6 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold shadow-lg shadow-slate-900/20 active:scale-95 transition-all">Fechar</button>
                        </div>
                    </div>
                </div>
            )}

            <div className="bg-primary-50 dark:bg-primary-900/10 border border-primary-100 dark:border-primary-900/20 p-4 rounded-xl flex items-start gap-3">
                <Users className="text-primary-600 mt-0.5" size={20} />
                <div className="text-sm text-primary-900 dark:text-primary-300">
                    <p className="font-bold">Dica de Gestão:</p>
                    <p>Clique em <strong>"Detalhes"</strong> para aprovar ou rejeitar pagamentos. Somente os participantes com status **OK (Verde)** aparecerão na lista impressa final.</p>
                </div>
            </div>
        </div>
    );
};
