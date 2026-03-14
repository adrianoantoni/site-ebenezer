import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { Calendar, Clock, MapPin, ArrowLeft, Heart, ThumbsUp, Share2, Map, Users } from 'lucide-react';
import { CommentSection } from '../components/common/CommentSection';
import { OptimizedImage } from '../components/ui/OptimizedImage';

export const EventDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { events, toggleEventReaction, comments, addComment, toggleCommentReaction } = useApp();
  const event = events.find(e => e.id === id);

  if (!event) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center flex-col gap-4">
        <h2 className="text-2xl font-bold text-slate-900">Evento não encontrado</h2>
        <Link to="/eventos" className="text-primary-600 hover:underline">Voltar para eventos</Link>
      </div>
    );
  }

  const eventComments = comments.filter(c => c.postId === id);

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="h-[600px] w-full relative">
        <div className="absolute inset-0 bg-black/30 z-10"></div>
        <OptimizedImage src={event.imageUrl} alt={event.title} className="w-full h-full" priority={true} />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white text-center px-4 drop-shadow-lg tracking-tight">{event.title}</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-20 relative z-30">
        <div className="bg-white rounded-xl shadow-xl p-8 mb-12">
          <Link to="/eventos" className="inline-flex items-center text-slate-500 hover:text-primary-600 mb-6 transition-colors">
            <ArrowLeft size={20} className="mr-2" /> Voltar para a lista
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 border-b border-slate-100 pb-8">
            <div className="flex items-center gap-3">
              <div className="bg-primary-50 p-3 rounded-full text-primary-600">
                <Calendar size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Data</p>
                <p className="font-medium">{new Date(event.date).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-primary-50 p-3 rounded-full text-primary-600">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Horário</p>
                <p className="font-medium">{event.time}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-primary-50 p-3 rounded-full text-primary-600">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Local</p>
                <p className="font-medium">{event.location}</p>
              </div>
            </div>
          </div>

          <div className="prose prose-xl max-w-none text-slate-600 mb- aggregation-y-8">
            <h3 className="text-3xl font-bold text-slate-900 mb-6">Sobre este evento</h3>
            <p className="whitespace-pre-line leading-relaxed">{event.description}</p>
          </div>

          {/* Reactions Bar */}
          <div className="border-t border-slate-100 pt-6 flex items-center justify-between">
            <div className="flex gap-4">
              <button
                onClick={() => toggleEventReaction(event.id, 'like')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all bg-slate-50 text-slate-600 hover:bg-slate-100`}
              >
                <ThumbsUp size={20} className={event.likes > 0 ? 'text-blue-600' : ''} />
                <span className="font-bold">{event.likes || 0}</span>
                <span className="hidden sm:inline">Curtidas</span>
              </button>

              <button
                onClick={() => toggleEventReaction(event.id, 'love')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all bg-slate-50 text-slate-600 hover:bg-slate-100`}
              >
                <Heart size={20} className={event.loves > 0 ? 'text-red-500' : ''} />
                <span className="font-bold">{event.loves || 0}</span>
                <span className="hidden sm:inline">Amei</span>
              </button>
            </div>
            <button
              onClick={() => {
                const url = window.location.href;
                const title = event.title;
                if (navigator.share) {
                  navigator.share({ title, url }).catch(console.error);
                } else {
                  navigator.clipboard.writeText(url);
                  alert('Link do evento copiado!');
                }
              }}
              className="text-slate-500 hover:text-primary-600 flex items-center gap-2"
            >
              <Share2 size={20} /> <span className="hidden sm:inline">Compartilhar</span>
            </button>
          </div>
        </div>

        {/* Registration Form for Excursions */}
        {event.type === 'excursion' && (
          <div className="bg-white rounded-xl shadow-xl p-8 mb-12 border-t-4 border-emerald-500">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-emerald-50 p-3 rounded-full text-emerald-600">
                <Map size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Inscrição para Excursão</h3>
                <p className="text-slate-500">Preencha os dados abaixo e anexe o comprovativo de pagamento.</p>
              </div>
            </div>

            <RegistrationForm eventId={event.id} />
          </div>
        )}

        {/* Comments Section */}
        <div className="bg-white rounded-xl shadow-xl p-8">
          <CommentSection
            targetId={event.id}
            comments={eventComments}
            onAddComment={addComment}
            onReact={toggleCommentReaction}
          />
        </div>
      </div>
    </div>
  );
};

const RegistrationForm: React.FC<{ eventId: string }> = ({ eventId }) => {
  const { showNotification } = useApp();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    guardianName: '',
    depositCode: '',
    paymentProofUrl: ''
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, paymentProofUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.depositCode || !formData.paymentProofUrl) {
      showNotification('error', 'Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, eventId })
      });

      if (res.ok) {
        showNotification('success', 'Inscrição enviada com sucesso! Aguarde a aprovação do administrador.');
        setFormData({
          name: '',
          phone: '',
          email: '',
          guardianName: '',
          depositCode: '',
          paymentProofUrl: ''
        });
      } else {
        throw new Error('Falha no envio');
      }
    } catch (error) {
      showNotification('error', 'Erro ao enviar inscrição. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Nome Completo *</label>
          <input
            required
            className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            value={formData.name}
            onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
            placeholder="Seu nome"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Telefone *</label>
          <input
            required
            className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            value={formData.phone}
            onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
            placeholder="(XX) XXXXX-XXXX"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">E-mail (Opcional)</label>
          <input
            type="email"
            className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            value={formData.email}
            onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
            placeholder="seu@email.com"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Nome do Responsável (Opcional)</label>
          <input
            className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            value={formData.guardianName}
            onChange={e => setFormData(prev => ({ ...prev, guardianName: e.target.value }))}
            placeholder="Para menores de idade"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Código de Depósito *</label>
          <input
            required
            className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            value={formData.depositCode}
            onChange={e => setFormData(prev => ({ ...prev, depositCode: e.target.value }))}
            placeholder="Ex: 123456789"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Comprovativo de Pagamento *</label>
          <div className="flex flex-col gap-4">
            <input
              type="file"
              accept="image/*"
              required
              onChange={handleImageChange}
              className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 cursor-pointer"
            />
            {formData.paymentProofUrl && (
              <div className="h-32 w-32 rounded-lg overflow-hidden border border-slate-200">
                <img src={formData.paymentProofUrl} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="pt-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full md:w-auto px-10 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-emerald-900/20 transition-all ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}`}
        >
          {isSubmitting ? 'Enviando...' : 'Confirmar Inscrição'}
        </button>
      </div>
    </form>
  );
};