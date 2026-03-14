import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Lock, ArrowLeft, Mail, ArrowRight, CheckCircle } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      const success = await login(email, password);
      if (success) {
        navigate('/admin/dashboard');
      }
    }
  };





  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 relative">
      <Link
        to="/"
        className="absolute top-8 left-8 text-slate-400 hover:text-white flex items-center gap-2 transition-colors font-medium"
      >
        <ArrowLeft size={20} /> Voltar para o Site
      </Link>

      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-500 to-primary-700"></div>

        <div className="text-center mb-8 pt-4">
          <div className="bg-slate-50 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-900 border border-slate-100 shadow-sm rotate-3 hover:rotate-0 transition-transform duration-500">
            <Lock size={32} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Área Administrativa</h1>
          <p className="text-slate-500">Acesse o painel de controle</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
            <input
              type="email"
              required
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
              placeholder="admin@ecclesia.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-bold text-slate-700">Senha</label>
              <Link
                to="/forgot-password"
                className="text-xs text-primary-600 hover:text-primary-800 font-medium"
              >
                Esqueceu a senha?
              </Link>
            </div>
            <input
              type="password"
              required
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <CheckCircle size={20} /> Entrar no Painel
          </button>

          <p className="text-center text-xs text-slate-400 mt-4 bg-slate-50 p-2 rounded border border-slate-100">
            Entre com suas credenciais de administrador
          </p>
        </form>
      </div>
    </div>
  );
};