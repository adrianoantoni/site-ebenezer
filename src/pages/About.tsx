import React from 'react';
import { useApp } from '../hooks/useApp';
import { User } from 'lucide-react';
import { OptimizedImage } from '../components/ui/OptimizedImage';

export const About: React.FC = () => {
  const { siteSettings } = useApp();

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-emerald-950 text-white py-32 text-center">
        <h1 className="text-4xl font-bold mb-4">Sobre Nós</h1>
        <p className="text-slate-300 max-w-2xl mx-auto px-4">Conheça nossa história, nossos valores e no que acreditamos.</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* History */}
        <div className="prose prose-xl mx-auto text-slate-600">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Nossa História</h2>
          <p className="whitespace-pre-line">
            {siteSettings.history || "Nossa história está sendo escrita..."}
          </p>
        </div>

        {/* Vision/Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-slate-50 p-10 rounded-2xl border-l-4 border-primary-500 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Nossa Missão</h3>
            <p className="text-slate-600 text-lg whitespace-pre-line">
              {siteSettings.mission || "Definindo nossa missão..."}
            </p>
          </div>
          <div className="bg-slate-50 p-10 rounded-2xl border-l-4 border-emerald-500 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Nossa Visão</h3>
            <p className="text-slate-600 text-lg whitespace-pre-line">
              {siteSettings.vision || "Definindo nossa visão..."}
            </p>
          </div>
        </div>

        {/* Leadership */}
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-10 text-center">Nossa Liderança</h2>
          {siteSettings.leaders && siteSettings.leaders.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {siteSettings.leaders.map((leader) => (
                <div key={leader.id} className="text-center group">
                  <div className="relative inline-block h-40 w-40 rounded-full overflow-hidden mb-4 border-4 border-slate-100 group-hover:border-primary-100 transition-colors bg-slate-200">
                    {leader.imageUrl ? (
                      <OptimizedImage
                        src={leader.imageUrl}
                        alt={leader.name}
                        className="w-full h-full"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <User size={64} />
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{leader.name}</h3>
                  <p className="text-primary-600 text-sm">{leader.role}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              <p className="text-slate-500">Nenhum líder cadastrado no momento.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};