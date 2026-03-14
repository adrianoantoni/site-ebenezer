import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, ArrowLeft, Loader2, CheckCircle, KeyRound } from 'lucide-react';

export const ResetPassword = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    useEffect(() => {
        console.log('ResetPassword component mounted');
        console.log('Search params:', Object.fromEntries(searchParams.entries()));
    }, [searchParams]);

    // Get initial values from URL if present
    const initialToken = searchParams.get('token') || '';

    const [token, setToken] = useState(initialToken);
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (newPassword !== confirmPassword) {
            setStatus('error');
            setMessage('As senhas não coincidem');
            return;
        }

        if (newPassword.length < 6) {
            setStatus('error');
            setMessage('A senha deve ter pelo menos 6 caracteres');
            return;
        }

        if (token.length < 6) {
            setStatus('error');
            setMessage('Código de verificação inválido');
            return;
        }

        setIsLoading(true);
        setStatus('idle');
        setMessage('');

        try {
            const response = await fetch('/api/auth/reset-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ token, newPassword })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Erro ao redefinir a senha');
            }

            setStatus('success');
            setMessage('Sua senha foi redefinida com sucesso! Você será redirecionado para o login.');

            setTimeout(() => {
                navigate('/admin/login');
            }, 3000);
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
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">Redefinir Senha</h1>
                    <p className="text-slate-500">
                        Insira o código recebido e sua nova senha.
                    </p>
                </div>

                {status === 'success' && (
                    <div className="bg-green-50 text-green-600 p-4 rounded-lg mb-6 text-center text-sm flex items-center justify-center gap-2">
                        <CheckCircle size={20} />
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
                        <label className="block text-sm font-medium text-slate-700 mb-2">Código de Verificação</label>
                        <div className="relative">
                            <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input
                                type="text"
                                required
                                value={token}
                                onChange={(e) => setToken(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-mono tracking-widest text-center text-lg"
                                placeholder="000000"
                                maxLength={6}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Nova Senha</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input
                                type="password"
                                required
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                                placeholder="********"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Confirmar Nova Senha</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input
                                type="password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                                placeholder="********"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading || status === 'success'}
                        className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                Redefinindo...
                            </>
                        ) : (
                            'Redefinir Senha'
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
