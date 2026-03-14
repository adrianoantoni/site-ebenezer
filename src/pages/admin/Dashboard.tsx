import React, { useState } from 'react';
import { useApp } from '../../hooks/useApp';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, LineChart, Line } from 'recharts';
import { Users, FileText, Calendar, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color }: { title: string, value: string | number, icon: any, color: string }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center transition-colors duration-300">
    <div className={`p-4 rounded-lg ${color} text-white mr-4 shadow-lg shadow-primary-900/10`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{value}</h3>
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  const { posts, events, usersList, stats } = useApp();
  const [activeChart, setActiveChart] = useState<'visits' | 'users' | 'registrations'>('visits');

  // Map real visit data for the chart
  const visitData = stats?.dailyVisits?.map(v => ({
    name: new Date(v.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
    value: v.count
  })) || [];

  const userData = stats?.userGrowth?.map(v => ({
    name: new Date(v.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
    value: v.count
  })) || [];

  const registrationData = stats?.registrationGrowth?.map(v => ({
    name: new Date(v.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
    value: v.count
  })) || [];

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400">Visão geral do sistema em tempo real.</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700 flex text-sm">
          <button onClick={() => setActiveChart('visits')} className={`px-3 py-1.5 rounded-md transition-all ${activeChart === 'visits' ? 'bg-primary-500 text-white shadow' : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'}`}>Visitas</button>
          <button onClick={() => setActiveChart('users')} className={`px-3 py-1.5 rounded-md transition-all ${activeChart === 'users' ? 'bg-emerald-500 text-white shadow' : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'}`}>Membros</button>
          <button onClick={() => setActiveChart('registrations')} className={`px-3 py-1.5 rounded-md transition-all ${activeChart === 'registrations' ? 'bg-orange-500 text-white shadow' : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'}`}>Inscrições</button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total de Visitas" value={stats?.totals?.registrations?.toString() || "0"} icon={TrendingUp} color="bg-blue-500" />
        <StatCard title="Membros" value={stats?.totals?.users || usersList.length} icon={Users} color="bg-emerald-500" />
        <StatCard title="Publicações" value={stats?.totals?.posts || posts.length} icon={FileText} color="bg-indigo-500" />
        <StatCard title="Eventos" value={stats?.totals?.events || events.length} icon={Calendar} color="bg-orange-500" />
      </div>

      {/* Main Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 h-96 transition-colors duration-300">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
            {activeChart === 'visits' && 'Visitas Recentes (30 Dias)'}
            {activeChart === 'users' && 'Novos Membros (30 Dias)'}
            {activeChart === 'registrations' && 'Inscrições em Eventos (30 Dias)'}
          </h3>
          <ResponsiveContainer width="100%" height="100%">
            {activeChart === 'visits' ? (
              <BarChart data={visitData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.1} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: '#0f172a', color: '#fff' }} />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : activeChart === 'users' ? (
              <AreaChart data={userData}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.1} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: '#0f172a', color: '#fff' }} />
                <Area type="monotone" dataKey="value" stroke="#10b981" fillOpacity={1} fill="url(#colorUsers)" />
              </AreaChart>
            ) : (
              <LineChart data={registrationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.1} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: '#0f172a', color: '#fff' }} />
                <Line type="monotone" dataKey="value" stroke="#f97316" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Side Stats / Recent Activity */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 transition-colors duration-300">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Atividade Recente</h3>
          <div className="space-y-6">
            {posts.length === 0 && usersList.length === 0 && <p className="text-slate-500 text-sm">Nenhuma atividade recente.</p>}

            {posts.slice(0, 3).map(post => (
              <div key={post.id} className="flex items-start gap-4 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center flex-shrink-0 text-indigo-600 dark:text-indigo-400">
                  <FileText size={14} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Nova Publicação</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">"{post.title}"</p>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 block">{new Date().toLocaleDateString()}</span>
                </div>
              </div>
            ))}

            {usersList.slice(0, 3).map(u => (
              <div key={u.id} className="flex items-start gap-4 animate-in fade-in slide-in-from-right-4 duration-700">
                <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0 text-emerald-600 dark:text-emerald-400">
                  <Users size={14} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Novo Membro</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{u.name}</p>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 block">{u.email}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};