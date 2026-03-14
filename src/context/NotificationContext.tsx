import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Notification } from '../types';
import { CheckCircle, XCircle, X } from 'lucide-react';

interface NotificationContextType {
    showNotification: (type: 'success' | 'error', message: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotification = () => {
    const context = useContext(NotificationContext);
    if (!context) throw new Error('useNotification must be used within NotificationProvider');
    return context;
};

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [notification, setNotification] = useState<Notification | null>(null);

    const showNotification = (type: 'success' | 'error', message: string) => {
        const id = Math.random().toString(36);
        setNotification({ id, type, message });
        setTimeout(() => {
            setNotification(prev => prev?.id === id ? null : prev);
        }, 4000);
    };

    return (
        <NotificationContext.Provider value={{ showNotification }}>
            {children}
            {notification && (
                <div className={`fixed top-4 right-4 z-[100] flex items-center p-4 rounded-lg shadow-lg border-l-4 transition-all duration-300 transform translate-y-0 ${notification.type === 'success' ? 'bg-white border-green-500 text-slate-800' : 'bg-white border-red-500 text-slate-800'
                    }`}>
                    <div className={`mr-3 ${notification.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                        {notification.type === 'success' ? <CheckCircle size={24} /> : <XCircle size={24} />}
                    </div>
                    <div className="mr-8">
                        <h4 className="font-bold text-sm">{notification.type === 'success' ? 'Sucesso' : 'Erro'}</h4>
                        <p className="text-sm text-slate-600">{notification.message}</p>
                    </div>
                    <button onClick={() => setNotification(null)} className="text-slate-400 hover:text-slate-600">
                        <X size={18} />
                    </button>
                </div>
            )}
        </NotificationContext.Provider>
    );
};
