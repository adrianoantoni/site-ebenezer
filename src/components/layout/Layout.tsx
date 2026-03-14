import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Church, Facebook, Instagram, Youtube, User as UserIcon, Bell, Info, AlertTriangle, CheckCircle } from 'lucide-react';
import { useApp } from '../../hooks/useApp';

export const Layout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { siteSettings, globalNotifications, ministries } = useApp();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false); // Also close mobile menu if open
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path ? "text-primary-600 font-semibold drop-shadow-sm" : "text-slate-600 hover:text-primary-600 hover:drop-shadow-md";

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Global Notifications Banner */}
      {globalNotifications?.filter(n => n.active).map(notification => (
        <div
          key={notification.id}
          className={`py-2.5 px-6 text-white text-center flex items-center justify-center gap-3 transition-all animate-in slide-in-from-top duration-500 ${notification.type === 'warning' ? 'bg-amber-500' :
            notification.type === 'success' ? 'bg-emerald-500' : 'bg-primary-600'
            }`}
        >
          {notification.type === 'warning' ? <AlertTriangle size={18} /> :
            notification.type === 'success' ? <CheckCircle size={18} /> : <Info size={18} />}
          <p className="text-sm font-bold tracking-wide">{notification.message}</p>
        </div>
      ))}

      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="w-full px-6 md:px-12">
          <div className="flex justify-between h-24 items-center">
            {/* Logo Section - Alinhado totalmente à esquerda */}
            <div className="flex items-center flex-shrink-0">
              <Link to="/" className="flex items-center gap-4 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary-500 rounded-full blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                  <img
                    src={siteSettings.logoUrl || "https://picsum.photos/seed/ecclesia-logo/200/200"}
                    alt={siteSettings.name}
                    className="w-16 h-16 object-cover rounded-full border-2 border-white/10 shadow-lg transform group-hover:scale-105 transition-all duration-500 relative z-10"
                  />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-800 tracking-tight leading-none group-hover:text-primary-600 transition-colors font-serif">
                    {siteSettings.name}
                  </h1>
                  <p className="text-slate-500 text-sm font-medium tracking-widest mt-0.5 group-hover:text-slate-700 transition-colors">
                    {siteSettings.subtitle || "Igreja Cristã"}
                  </p>
                </div>
              </Link>
            </div>

            {/* Desktop Menu - Alinhado totalmente à direita */}
            <div className="hidden lg:flex lg:items-center lg:space-x-10">
              <Link to="/" className={`text-sm font-medium transition-colors ${isActive('/')}`}>Início</Link>
              <Link to="/sobre" className={`text-sm font-medium transition-colors ${isActive('/sobre')}`}>Sobre</Link>

              <div className="relative group">
                <Link to="/ministerios" className={`text-sm font-medium transition-all flex items-center gap-1 ${isActive('/ministerios')}`}>
                  Ministérios
                </Link>
                {/* Submenu */}
                <div className="absolute top-full left-0 w-64 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 border border-slate-100 overflow-hidden">
                  <div className="py-2">
                    {ministries && ministries.length > 0 ? (
                      ministries.map((ministry) => (
                        <Link
                          key={ministry.id}
                          to={`/ministerios/${ministry.id}`}
                          className="block px-4 py-3 text-slate-600 hover:text-primary-600 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0"
                        >
                          {ministry.name}
                        </Link>
                      ))
                    ) : (
                      <span className="block px-4 py-3 text-slate-400 text-sm">Nenhum ministério cadastrado</span>
                    )}
                  </div>
                </div>
              </div>

              <Link to="/eventos" className={`text-sm font-medium transition-colors ${isActive('/eventos')}`}>Eventos</Link>
              <Link to="/galeria" className={`text-sm font-medium transition-colors ${isActive('/galeria')}`}>Galeria</Link>
              <Link to="/biblia" className={`text-sm font-medium transition-colors ${isActive('/biblia')}`}>Bíblia</Link>
              <Link to="/blog" className={`text-sm font-medium transition-colors ${isActive('/blog')}`}>Blog</Link>
              <Link to="/contato" className={`text-sm font-medium transition-colors ${isActive('/contato')}`}>Contato</Link>

              <div className="pl-4 border-l border-slate-200">
                <Link
                  to="/admin"
                  className="px-5 py-2.5 rounded-full bg-amber-600 text-white hover:bg-amber-700 transition-all flex items-center gap-2 text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  <UserIcon size={14} /> Área Admin
                </Link>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl">
            <div className="px-4 pt-4 pb-6 space-y-2">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-lg text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50">Início</Link>
              <Link to="/sobre" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-lg text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50">Sobre</Link>
              <Link to="/ministerios" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-lg text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50">Ministérios</Link>
              <Link to="/eventos" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-lg text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50">Eventos</Link>
              <Link to="/galeria" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-lg text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50">Galeria</Link>
              <Link to="/biblia" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-lg text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50">Bíblia Online</Link>
              <Link to="/blog" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-lg text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50">Blog</Link>
              <Link to="/contato" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-lg text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50">Contato</Link>
              <div className="border-t border-slate-100 my-2 pt-2">
                <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-lg text-base font-medium text-amber-600 hover:text-amber-700 hover:bg-amber-50">Área Administrativa</Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-emerald-950 text-slate-300">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-emerald-900/50 p-2 rounded-lg">
                  <Church className="h-6 w-6 text-primary-500" />
                </div>
                <span className="font-bold text-2xl text-white">{siteSettings.name}</span>
              </div>
              <p className="text-slate-400 mb-8 max-w-sm leading-relaxed">
                Levando a palavra e o amor ao próximo. Uma comunidade acolhedora onde todos são bem-vindos para crescer espiritualmente.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="bg-emerald-900/50 p-2 rounded-full text-slate-400 hover:text-white hover:bg-primary-600 transition-all"><Facebook size={20} /></a>
                <a href="#" className="bg-emerald-900/50 p-2 rounded-full text-slate-400 hover:text-white hover:bg-pink-600 transition-all"><Instagram size={20} /></a>
                <a href="#" className="bg-emerald-900/50 p-2 rounded-full text-slate-400 hover:text-white hover:bg-red-600 transition-all"><Youtube size={20} /></a>
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-6">Navegação</h3>
              <ul className="space-y-3">
                <li><Link to="/sobre" className="hover:text-primary-400 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-slate-600 rounded-full"></span> Quem Somos</Link></li>
                <li><Link to="/eventos" className="hover:text-primary-400 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-slate-600 rounded-full"></span> Programação</Link></li>
                <li><Link to="/galeria" className="hover:text-primary-400 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-slate-600 rounded-full"></span> Galeria</Link></li>
                <li><Link to="/biblia" className="hover:text-primary-400 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-slate-600 rounded-full"></span> Bíblia Online</Link></li>
                <li><Link to="/blog" className="hover:text-primary-400 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-slate-600 rounded-full"></span> Mensagens</Link></li>
                <li><Link to="/contato" className="hover:text-primary-400 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-slate-600 rounded-full"></span> Pedidos de Oração</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-6">Contato</h3>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="flex items-start gap-3">
                  <span className="text-slate-500 mt-1">📍</span>
                  {siteSettings.address}
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-slate-500">📞</span>
                  {siteSettings.phone}
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-slate-500">✉️</span>
                  {siteSettings.email}
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-emerald-900/50 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
            <p>© {new Date().getFullYear()} {siteSettings.name}. Todos os direitos reservados.</p>
            <p className="mt-2 md:mt-0">Desenvolvido com excelência.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
