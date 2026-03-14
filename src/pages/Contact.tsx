import React, { useState } from 'react';
import { useApp } from '../hooks/useApp';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, Calendar } from 'lucide-react';

export const Contact: React.FC = () => {
  const { addMessage, siteSettings } = useApp();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Add message to global state (Admin will see it)
    addMessage({
      name: formData.name,
      email: formData.email,
      message: formData.message
    });

    setStatus('success');
    setFormData({ name: '', email: '', message: '' });

    // Reset status after 5 seconds
    setTimeout(() => {
      setStatus('idle');
    }, 5000);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-emerald-950 text-white py-32 text-center">
        <h1 className="text-4xl font-bold mb-4">Fale Conosco</h1>
        <p className="text-slate-300">Estamos aqui para ouvir você. Envie sua mensagem ou pedido de oração.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-slate-900">Informações</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary-100 p-3 rounded-lg text-primary-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Endereço</h3>
                  <p className="text-slate-600 whitespace-pre-line">{siteSettings.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary-100 p-3 rounded-lg text-primary-600">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Telefone</h3>
                  <p className="text-slate-600">{siteSettings.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary-100 p-3 rounded-lg text-primary-600">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Email</h3>
                  <p className="text-slate-600">{siteSettings.email}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mt-8">
              <div className="bg-gradient-to-r from-emerald-950 to-emerald-900 p-6 text-white">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-white/10 p-2 rounded-lg">
                    <Clock size={20} className="text-primary-400" />
                  </div>
                  <h3 className="font-bold text-xl">Horários de Culto</h3>
                </div>
                <p className="text-slate-400 text-sm">Participe de nossos encontros presenciais.</p>
              </div>

              <div className="p-6">
                {siteSettings.serviceTimes.length > 0 ? (
                  <div className="space-y-4">
                    {siteSettings.serviceTimes.map(schedule => (
                      <div key={schedule.id} className="group flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-primary-200 hover:bg-primary-50/30 transition-all duration-300">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-primary-600 group-hover:border-primary-200 transition-colors shadow-sm">
                            <Calendar size={18} />
                          </div>
                          <div>
                            <span className="font-bold block text-slate-900 group-hover:text-primary-700 transition-colors uppercase tracking-wide text-xs mb-0.5">{schedule.day}</span>
                            <span className="text-sm font-medium text-slate-600 group-hover:text-slate-800 transition-colors">{schedule.description}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm group-hover:border-primary-200 transition-colors">
                          <Clock size={14} className="text-primary-500" />
                          <span className="font-bold text-slate-900 text-sm">{schedule.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                    <Clock size={32} className="mx-auto mb-3 text-slate-300" />
                    <p>Nenhum horário cadastrado no momento.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Envie uma mensagem</h2>

            {status === 'success' && (
              <div className="bg-green-50 text-green-700 p-4 rounded-lg text-center mb-6 border border-green-200">
                Mensagem enviada com sucesso! Entraremos em contato em breve.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Nome Completo</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  placeholder="Seu nome"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Mensagem</label>
                <textarea
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Como podemos ajudar?"
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                <CheckCircle size={20} /> Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};