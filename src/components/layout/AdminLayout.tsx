import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Calendar,
  Users,
  MessageSquare,
  LogOut,
  Settings,
  Menu,
  X,
  Mail,
  Info,
  HeartHandshake,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
  Map,
  Bell,
  Image as ImageIcon
} from 'lucide-react';
import { useApp } from '../../hooks/useApp';

export const AdminLayout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const { logout, user, messages, siteSettings } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  // States for UI preferences
  const [sidebarOpen, setSidebarOpen] = useState(false); // For mobile
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('admin_sidebar_collapsed') === 'true');
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('admin_theme') === 'dark');

  // Handle Dark Mode Effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('admin_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Handle Sidebar Collapse Persistence
  useEffect(() => {
    localStorage.setItem('admin_sidebar_collapsed', String(collapsed));
  }, [collapsed]);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const unreadMessagesCount = messages.filter(m => !m.read).length;

  const navItems = [
    { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Painel' },
    { path: '/admin/messages', icon: Mail, label: 'Mensagens', badge: unreadMessagesCount },
    { path: '/admin/posts', icon: FileText, label: 'Publicações' },
    { path: '/admin/events', icon: Calendar, label: 'Eventos' },
    { path: '/admin/registrations', icon: Map, label: 'Listas de Excursão' },
    { path: '/admin/ministries', icon: HeartHandshake, label: 'Ministérios' },
    { path: '/admin/gallery', icon: ImageIcon, label: 'Galeria' },
    { path: '/admin/leaders', icon: Users, label: 'Liderança' },
    { path: '/admin/users', icon: Users, label: 'Usuários' },
    { path: '/admin/comments', icon: MessageSquare, label: 'Comentários' },
    { path: '/admin/about', icon: Info, label: 'Sobre Nós' },
    { path: '/admin/settings', icon: Settings, label: 'Configurações' },
    { path: '/admin/notifications', icon: Bell, label: 'Notificações' },
  ];

  const isActive = (path: string) => location.pathname === path ? "bg-primary-600 text-white shadow-lg shadow-primary-900/20" : "text-slate-400 hover:bg-emerald-900/50 hover:text-white";

  return (
    <div className={`min-h-screen bg-slate-100 dark:bg-slate-900 flex transition-colors duration-300`}>
      {/* Sidebar for Desktop */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-emerald-950 border-r border-emerald-900/40 transform transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full md:translate-x-0'}
          ${collapsed ? 'md:w-20' : 'md:w-64'}
        `}
      >
        <div className={`flex items-center h-16 px-4 bg-emerald-950 border-b border-emerald-900/40 ${collapsed ? 'justify-center' : 'justify-between'}`}>
          {!collapsed && (
            <span className="text-xl font-bold text-white tracking-wider animate-fade-in flex items-baseline gap-2">
              {siteSettings.name.toUpperCase()}
              {siteSettings.adminSuffix && siteSettings.adminSuffix.toUpperCase() !== siteSettings.name.toUpperCase() && (
                <span className="text-xs text-primary-500">{siteSettings.adminSuffix}</span>
              )}
            </span>
          )}
          {collapsed && <span className="text-xl font-bold text-primary-500">E.</span>}

          <div className="flex items-center gap-2">
            {/* Collapse Toggle (Desktop Only) */}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden md:flex items-center justify-center p-2 text-slate-400 hover:text-white hover:bg-emerald-900/50 rounded-lg transition-colors"
              title={collapsed ? "Expandir Menu" : "Encolher Menu"}
            >
              {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </button>

            {/* Mobile Close Button */}
            <button onClick={() => setSidebarOpen(false)} className="md:hidden text-slate-400">
              <X size={24} />
            </button>
          </div>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto max-h-[calc(100vh-140px)] scrollbar-thin scrollbar-thumb-slate-700">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-all group relative
                ${isActive(item.path)}
                ${collapsed ? 'justify-center' : 'justify-start'}
              `}
              title={collapsed ? item.label : ''}
              onClick={() => setSidebarOpen(false)}
            >
              <div className="relative">
                <item.icon size={22} className={`flex-shrink-0 ${collapsed ? '' : 'mr-3'}`} />
                {item.badge && collapsed ? (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-emerald-950">
                    {item.badge}
                  </span>
                ) : null}
              </div>

              {!collapsed && (
                <span className="truncate flex-1">{item.label}</span>
              )}

              {!collapsed && item.badge ? (
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full ml-auto">
                  {item.badge}
                </span>
              ) : null}

              {/* Tooltip for collapsed mode */}
              {collapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-emerald-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 border border-emerald-800">
                  {item.label}
                </div>
              )}
            </Link>
          ))}
        </nav>

        {/* Footer Actions */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-emerald-900/40 bg-emerald-950">
          <div className={`flex items-center ${collapsed ? 'justify-center flex-col gap-4' : 'justify-between'}`}>
            {!collapsed && (
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary-600 to-purple-600 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                  {user?.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                  <p className="text-xs text-slate-500 truncate capitalize">{user?.role}</p>
                </div>
              </div>
            )}

            <button
              onClick={handleLogout}
              className={`text-red-400 hover:text-red-300 hover:bg-emerald-900/50 p-2 rounded-lg transition-colors ${collapsed ? '' : ''}`}
              title="Sair"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out
          ${collapsed ? 'md:ml-20' : 'md:ml-64'}
        `}
      >
        {/* Top Header */}
        <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 transition-colors duration-300 sticky top-0 z-40">
          <div className="flex items-center">
            <button onClick={() => setSidebarOpen(true)} className="md:hidden text-slate-500 dark:text-slate-400 mr-4">
              <Menu size={24} />
            </button>
            <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200 hidden sm:block">
              Área Administrativa
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              title={darkMode ? "Mudar para modo claro" : "Mudar para modo escuro"}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-1"></div>

            <Link to="/" className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 font-medium flex items-center gap-1">
              Ver Site <span className="hidden sm:inline">Público</span>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300">
          {children}
        </main>
      </div>
    </div>
  );
};