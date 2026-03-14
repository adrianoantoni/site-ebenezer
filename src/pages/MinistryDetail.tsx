import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { ArrowLeft, User, Calendar, Clock, MapPin } from 'lucide-react';
import { OptimizedImage } from '../components/ui/OptimizedImage';

export const MinistryDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { ministries } = useApp();

    const ministry = ministries.find(m => m.id === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!ministry) {
        return (
            <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center bg-slate-50 px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-800 mb-4">Ministério não encontrado</h2>
                <p className="text-slate-600 mb-8 max-w-md">O ministério que você está procurando não existe ou pode ter sido removido.</p>
                <button
                    onClick={() => navigate('/ministerios')}
                    className="px-6 py-3 bg-primary-600 text-white rounded-full font-semibold hover:bg-primary-700 transition-colors flex items-center gap-2"
                >
                    <ArrowLeft size={20} />
                    Voltar para Ministérios
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen pb-20">
            {/* Hero Section */}
            <div className="relative h-[60vh] w-full bg-emerald-950 overflow-hidden">
                <div className="absolute inset-0 opacity-60">
                    <OptimizedImage src={ministry.imageUrl} alt={ministry.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/60 to-transparent flex flex-col justify-end pb-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto w-full">
                        <Link to="/ministerios" className="inline-flex items-center text-slate-300 hover:text-white mb-6 transition-colors group">
                            <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                            Voltar para Lista
                        </Link>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 shadow-sm">{ministry.name}</h1>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white rounded-2xl p-8 shadow-xl border border-slate-100">
                            <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">Sobre o Ministério</h2>
                            <div className="prose prose-lg text-slate-600 max-w-none whitespace-pre-line leading-relaxed">
                                {ministry.description}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Leadership Card */}
                        <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-100">
                            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <User className="text-primary-600" size={24} />
                                Liderança
                            </h3>

                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                                    <User size={32} />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900 text-lg">{ministry.leader || 'A definir'}</p>
                                    <p className="text-slate-500 text-sm">{ministry.leaderRole || 'Líder'}</p>
                                </div>
                            </div>
                        </div>

                        {/* Schedule/Contact Card (Placeholder - could be dynamic if data existed) */}
                        <div className="bg-primary-50 rounded-2xl p-6 border border-primary-100">
                            <h3 className="text-lg font-bold text-primary-900 mb-4">Interessado em participar?</h3>
                            <p className="text-primary-800 mb-6 text-sm">
                                Entre em contato conosco para saber mais sobre como você pode fazer parte deste ministério.
                            </p>
                            <Link
                                to="/contato"
                                className="block w-full text-center py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-semibold transition-colors shadow-md"
                            >
                                Fale Conosco
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
