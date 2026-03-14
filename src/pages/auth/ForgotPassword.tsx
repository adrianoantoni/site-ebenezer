import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft, Loader2, CheckCircle, ArrowRight } from 'lucide-react';


export const ForgotPassword = () => {
    const navigate = useNavigate();
    const [identifier, setIdentifier] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setStatus('idle');
        setMessage('');

        console.log('Initiating password recovery for:', identifier);

        try {
            const response = await fetch('/api/auth/forgot-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ identifier })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Ocorreu um erro ao enviar o email');
            }

            // Navigate IMMEDIATELY before setting any state
            // This ensures navigation happens without being blocked by re-renders
            console.log('✅ Email sent successfully, navigating to reset-password...');
            console.log('Identifier:', identifier);
            navigate(`/reset-password?identifier=${encodeURIComponent(identifier)}`, { replace: true });

            // Set success state after navigation is triggered
            setStatus('success');
            setMessage('Código enviado! Redirecionando...');
        } catch (error: any) {
            setStatus('error');
            setMessage(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="bg-primary-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-primary-600">
                        <Mail size={32} />
                    </div>
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">Recuperar Senha</h1>
                    <p className="text-slate-500">
                        Digite seu e-mail para receber as instruções.
                    </p>
                </div>

                {status === 'success' && (
                    <div className="bg-green-50 text-green-600 p-4 rounded-lg mb-6 text-center text-sm">
                        {message}
                    </div>
                )}

                {status === 'error' && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 text-center text-sm">
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Seu E-mail</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input
                                type="text"
                                required
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                                placeholder="Email ou Telefone"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                Enviando...
                            </>
                        ) : (
                            <>
                                <CheckCircle size={20} />
                                Enviar Instruções
                                <ArrowRight size={18} />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <Link to="/admin/login" className="text-primary-600 hover:text-primary-700 font-medium flex items-center justify-center gap-2">
                        <ArrowLeft size={20} />
                        Voltar para o Login
                    </Link>
                </div>
            </div>
        </div>
    );
};
