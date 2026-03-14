import React, { createContext, useContext, useState, useEffect } from 'react';
import { SiteSettings } from '../types';
import { INITIAL_SETTINGS } from '../data/initialData';
import { useNotification } from './NotificationContext';

interface SettingsContextType {
    siteSettings: SiteSettings;
    updateSiteSettings: (settings: SiteSettings) => Promise<void>;
    resetAllData: () => void;
    loading: boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (!context) throw new Error('useSettings must be used within SettingsProvider');
    return context;
};

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [siteSettings, setSiteSettings] = useState<SiteSettings>(INITIAL_SETTINGS);
    const [loading, setLoading] = useState(true);
    const { showNotification } = useNotification();

    // Fetch settings on mount
    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/settings');

            if (response.ok) {
                const data = await response.json();
                // Ensure array properties exist
                const mergedSettings = {
                    ...INITIAL_SETTINGS, // Fallback for missing fields
                    ...data,
                    serviceTimes: Array.isArray(data.serviceTimes) ? data.serviceTimes : [],
                    leaders: Array.isArray(data.leaders) ? data.leaders : INITIAL_SETTINGS.leaders
                };
                setSiteSettings(mergedSettings);
            } else {
                console.warn('Backend settings not found or error, using defaults.');
            }
        } catch (error) {
            console.error('Error fetching settings:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateSiteSettings = async (newSettings: SiteSettings) => {
        // Optimistic update to UI
        setSiteSettings(newSettings);

        try {
            const token = localStorage.getItem('ecclesia_token');
            const headers: HeadersInit = {
                'Content-Type': 'application/json',
            };
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }

            const response = await fetch('/api/settings', {
                method: 'PUT',
                headers,
                body: JSON.stringify(newSettings),
            });

            if (response.ok) {
                showNotification('success', 'Configurações salvas com sucesso!');
            } else {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Falha ao salvar');
            }
        } catch (error) {
            console.error('Error updating settings:', error);
            showNotification('error', 'Erro ao salvar no servidor. Verifique sua conexão.');
            // Optionally revert state here if strict consistency is needed
        }
    };

    const resetAllData = () => {
        if (confirm('Tem certeza? Isso substituirá as configurações atuais pelos valores padrão.')) {
            updateSiteSettings(INITIAL_SETTINGS);
        }
    };

    return (
        <SettingsContext.Provider value={{ siteSettings, updateSiteSettings, resetAllData, loading }}>
            {children}
        </SettingsContext.Provider>
    );
};
