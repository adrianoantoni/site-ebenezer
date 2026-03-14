import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, MapPin, Heart, Users, Music, ChevronLeft, ChevronRight, X, Image as ImageIcon } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { OptimizedImage } from '../components/ui/OptimizedImage';

export const Home: React.FC = () => {
  const { posts, events, siteSettings, leaders } = useApp();
  const [memberIndex, setMemberIndex] = React.useState(0);
  const [pastorIndex, setPastorIndex] = React.useState(0);
  const [selectedLeader, setSelectedLeader] = React.useState<any | null>(null);

  const recentPosts = posts.slice(0, 3);
  const upcomingEvents = events.slice(0, 3);

  const pastors = leaders.filter(l => l.type === 'pastor').sort((a, b) => a.priority - b.priority);
  const members = leaders.filter(l => l.type === 'member').sort((a, b) => a.priority - b.priority);

  // Auto-carousel for members
  React.useEffect(() => {
    if (members.length > 4) {
      const interval = setInterval(() => {
        setMemberIndex((prev) => (prev + 4 >= members.length ? 0 : prev + 4));
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [members.length]);

  const visiblePastors = pastors.slice(pastorIndex, pastorIndex + 4);
  const visibleMembers = members.slice(memberIndex, memberIndex + 4);

  const nextPastors = () => setPastorIndex(prev => (prev + 4 >= pastors.length ? 0 : prev + 4));
  const prevPastors = () => setPastorIndex(prev => (prev - 4 < 0 ? Math.max(0, pastors.length - 4) : prev - 4));

  const nextMembers = () => setMemberIndex(prev => (prev + 4 >= members.length ? 0 : prev + 4));
  const prevMembers = () => setMemberIndex(prev => (prev - 4 < 0 ? Math.max(0, members.length - 4) : prev - 4));

  return (
    <div className="bg-white">
      {/* Modern Hero Section */}
      <section className="relative h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-emerald-950">
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/50 to-emerald-950/30 z-10"></div>
          <img
            src={siteSettings.heroImageUrl || "https://picsum.photos/seed/church-hero/1920/1080"}
            alt="Church Hero"
            fetchPriority="high"
            loading="eager"
            className="w-full h-full object-cover transform scale-105 animate-slow-zoom"
          />
        </div>

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto space-y-8">
          <div className="inline-block bg-primary-500/20 backdrop-blur-sm border border-primary-500/30 text-primary-100 px-4 py-1.5 rounded-full text-sm font-medium tracking-wide mb-2">
            BEM-VINDO À {siteSettings.name.toUpperCase()}
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight drop-shadow-lg">
            Um lugar de <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-sky-300">Fé</span>,<br />
            Esperança e Amor.
          </h1>
          <p className="text-xl md:text-2xl font-light text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Junte-se a nós para adorar, servir e crescer em comunhão.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center pt-8">
            <Link to="/sobre" className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full font-bold transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-emerald-600/30">
              Conheça Nossa História
            </Link>
            <Link to="/eventos" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full font-bold transition-all transform hover:-translate-y-1">
              Ver Programação
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50 z-20">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-primary-600 font-bold tracking-wide uppercase text-sm mb-3">Nossos Pilares</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-6 font-serif">Como vivemos nossa fé</h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              Somos chamados para amar a Deus e amar as pessoas, servindo nossa comunidade e levando a luz do evangelho a todos os lugares.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Adoração', desc: 'Cultos vibrantes e inspiradores onde nos conectamos com o sagrado.', icon: Music, color: 'bg-purple-100 text-purple-600' },
              { title: 'Comunhão', desc: 'Grupos pequenos para crescermos juntos e fortalecermos laços.', icon: Users, color: 'bg-blue-100 text-blue-600' },
              { title: 'Serviço', desc: 'Projetos sociais que impactam e transformam nossa cidade.', icon: Heart, color: 'bg-red-100 text-red-600' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 font-serif">Próximos Eventos</h2>
              <p className="text-slate-500 mt-2 text-lg">Não perca o que Deus está fazendo em nosso meio</p>
            </div>
            <Link to="/eventos" className="group flex items-center gap-2 text-primary-600 font-bold hover:text-primary-700 bg-primary-50 px-5 py-2 rounded-full transition-colors">
              Ver calendário completo <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingEvents.map(event => (
              <div key={event.id} className="group bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-300">
                <div className="h-56 overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-10" />
                  <div className="absolute top-4 right-4 z-20 bg-white/95 backdrop-blur px-4 py-2 rounded-lg text-center shadow-sm">
                    <span className="block text-xl font-bold text-slate-900 leading-none">{new Date(event.date).getDate()}</span>
                    <span className="block text-xs uppercase font-bold text-slate-500">{new Date(event.date).toLocaleDateString('pt-BR', { month: 'short' })}</span>
                  </div>
                  <OptimizedImage
                    src={event.imageUrl}
                    alt={event.title}
                    className="w-full h-full group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-primary-600 transition-colors">{event.title}</h3>
                  <div className="space-y-3 text-sm text-slate-500 mb-6">
                    <div className="flex items-center gap-3">
                      <Clock size={18} className="text-primary-500" /> {event.time}
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin size={18} className="text-primary-500" /> {event.location}
                    </div>
                  </div>
                  <Link to={`/eventos/${event.id}`} className="inline-block w-full text-center py-3 rounded-lg bg-slate-50 text-slate-700 font-medium hover:bg-slate-100 transition-colors">
                    Detalhes do Evento
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4 border-b border-slate-200 pb-8">
            <div>
              <h2 className="text-primary-600 font-bold tracking-wide uppercase text-sm mb-2">Blog & Estudos</h2>
              <h2 className="text-4xl font-bold text-slate-900 font-serif">Últimas Mensagens</h2>
            </div>
            <Link to="/blog" className="text-slate-600 hover:text-primary-600 font-medium flex items-center gap-2 transition-colors">
              Ler todas as mensagens <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {recentPosts.map(post => (
              <Link to={`/blog/${post.id}`} key={post.id} className="group flex flex-col sm:flex-row gap-6 items-start p-4 rounded-2xl bg-white border border-slate-100 hover:shadow-xl transition-all duration-300">
                <div className="w-full sm:w-48 h-32 flex-shrink-0 overflow-hidden rounded-xl">
                  <OptimizedImage
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="flex-1">
                  <span className="inline-block text-xs font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded mb-3">
                    {post.tags[0]}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 text-sm line-clamp-2 mb-3 leading-relaxed">{post.excerpt}</p>
                  <span className="text-xs text-slate-500 font-medium">{new Date(post.date).toLocaleDateString()} • Por {post.author}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pastoral Team Section */}
      {leaders.length > 0 && (
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-primary-600 font-bold tracking-wide uppercase text-sm mb-3">Nossa Liderança</h2>
              <h3 className="text-4xl font-bold text-slate-900 mb-6 font-serif">Equipe Pastoral</h3>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                Conheça os servos que dedicam suas vidas para guiar nossa comunidade no caminho da fé.
              </p>
            </div>

            {/* Pastors Group */}
            {pastors.length > 0 && (
              <div className="mb-20">
                <div className="flex items-center justify-between mb-10 border-l-4 border-primary-500 pl-4">
                  <h4 className="text-2xl font-bold text-slate-800">Equipe Pastoral</h4>
                  {pastors.length > 4 && (
                    <div className="flex gap-2">
                      <button onClick={prevPastors} className="p-2 rounded-full border border-slate-200 hover:bg-slate-50 transition-colors text-slate-400 hover:text-primary-600"><ChevronLeft size={20} /></button>
                      <button onClick={nextPastors} className="p-2 rounded-full border border-slate-200 hover:bg-slate-50 transition-colors text-slate-400 hover:text-primary-600"><ChevronRight size={20} /></button>
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap justify-center gap-10">
                  {visiblePastors.map((leader) => (
                    <div key={leader.id} className="w-full max-w-[300px] animate-in fade-in slide-in-from-right-4 duration-500 cursor-pointer" onClick={() => setSelectedLeader(leader)}>
                      <LeaderCard leader={leader} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Members Group with Auto Carousel Effect */}
            {members.length > 0 && (
              <div className="relative">
                <div className="flex items-center justify-between mb-10 border-l-4 border-emerald-500 pl-4">
                  <h4 className="text-2xl font-bold text-slate-800">Liderança e Membros</h4>
                  {members.length > 4 && (
                    <div className="flex gap-2">
                      <button onClick={prevMembers} className="p-2 rounded-full border border-slate-200 hover:bg-slate-50 transition-colors text-slate-400 hover:text-emerald-600"><ChevronLeft size={20} /></button>
                      <button onClick={nextMembers} className="p-2 rounded-full border border-slate-200 hover:bg-slate-50 transition-colors text-slate-400 hover:text-emerald-600"><ChevronRight size={20} /></button>
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap justify-center gap-10">
                  {visibleMembers.map((leader, idx) => (
                    <div key={`${leader.id}-${idx}`} className="w-full max-w-[300px] animate-in fade-in slide-in-from-right-4 duration-700 cursor-pointer" onClick={() => setSelectedLeader(leader)}>
                      <LeaderCard leader={leader} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Precisa de oração ou quer conversar?</h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Não caminhe sozinho. Nossa equipe pastoral está pronta para ouvir você e orar por suas necessidades.
          </p>
          <Link to="/contato" className="inline-flex items-center gap-2 bg-white text-primary-700 px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:bg-slate-50 transition-all transform hover:-translate-y-1">
            Entre em Contato Agora
          </Link>
        </div>
      </section>

      {/* Biography Modal */}
      {selectedLeader && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="relative h-64 sm:h-80 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10" />
              <img
                src={selectedLeader.imageUrl}
                alt={selectedLeader.name}
                className="w-full h-full object-cover object-top"
              />
              <button
                onClick={() => setSelectedLeader(null)}
                className="absolute top-4 right-4 z-20 bg-white/20 hover:bg-white/40 backdrop-blur p-2 rounded-full text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-8 sm:p-12 -mt-16 relative z-20">
              <div className="mb-6">
                <span className="text-primary-600 font-bold tracking-widest uppercase text-xs mb-2 block">{selectedLeader.role}</span>
                <h3 className="text-3xl font-bold text-slate-900">{selectedLeader.name}</h3>
              </div>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed text-lg whitespace-pre-line">
                  {selectedLeader.bio || "Biografia em breve. Este líder dedica sua vida ao serviço de Deus e da comunidade."}
                </p>
              </div>
              <div className="mt-10 pt-8 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setSelectedLeader(null)}
                  className="px-8 py-3 bg-slate-900 text-white rounded-full font-bold hover:bg-primary-600 transition-all shadow-lg hover:shadow-primary-600/30"
                >
                  Fechar Biografia
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const LeaderCard: React.FC<{ leader: any }> = ({ leader }) => (
  <div className="group flex flex-col items-center">
    <div className="relative w-full aspect-[4/5] mb-6 overflow-hidden rounded-2xl shadow-lg transform transition-transform duration-500 group-hover:-translate-y-2">
      <div className="absolute top-4 right-4 z-20 bg-primary-600/90 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg">
        <ArrowRight size={16} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
      <OptimizedImage
        src={leader.imageUrl || "https://picsum.photos/seed/" + leader.id + "/400/500"}
        alt={leader.name}
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
      />
      <div className="absolute bottom-6 left-6 right-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-white/80 text-sm font-medium italic">"{leader.role}"</p>
      </div>
    </div>
    <h4 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-primary-600 transition-colors">{leader.name}</h4>
    <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider">{leader.role}</p>
  </div>
);