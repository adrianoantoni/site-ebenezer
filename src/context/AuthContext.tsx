import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { loadState, safeSetItem } from '../lib/storage';
// We need access to usersList to verify login, but usersList is in ContentContext.
// This creates a dependency. For now, let's keep usersList inside AuthContext or pass it in?
// Actually, standard Auth often handles user management or fetches from API.
// In this mock setup, `usersList` was in `AppContext`.
// Let's decide: Does AuthContext manage the list of all users? Or just the current session?
// The original `login` function searched `usersList`. 
// To avoid circular dependencies (ContentContext needing AuthContext, AuthContext needing ContentContext),
// I will move `usersList` management to `AuthContext` OR keep a simple initial check.

// Moving `usersList` to AuthContext makes sense for an Admin/User management system.
// So `AuthContext` will manage: currentUser, login, logout, AND usersList (CRUD).

import { INITIAL_USERS } from '../data/initialData';
import { useNotification } from './NotificationContext';

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
    usersList: User[];
    addUser: (user: Omit<User, 'id'>) => void;
    updateUser: (id: string, updates: Partial<User>) => void;
    deleteUser: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(() => loadState('ecclesia_user_session', null));
    const [usersList, setUsersList] = useState<User[]>([]);
    const { showNotification } = useNotification();

    // Validate session on mount
    useEffect(() => {
        if (user) {
            fetchUsers();
        }
    }, [user]);

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('ecclesia_token');
            console.log('🔍 Fetching users... Token exists:', !!token);
            if (token) {
                console.log('Token preview:', token.substring(0, 50) + '...');
            }
            if (!token) {
                console.warn('⚠️ No token found, skipping user fetch');
                return;
            }

            const response = await fetch('/api/users', {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            console.log('📡 Users API response status:', response.status);

            if (response.ok) {
                const data = await response.json();
                console.log('✅ Users fetched successfully:', data.length, 'users');
                console.log('Users data:', data);
                setUsersList(data);
            } else if (response.status === 403 || response.status === 401) {
                console.error('❌ Token inválido ou expirado. Fazendo logout...');
                // Token is invalid, clear session
                setUser(null);
                setUsersList([]);
                localStorage.removeItem('ecclesia_user_session');
                localStorage.removeItem('ecclesia_token');
                showNotification('error', 'Sessão expirada. Por favor, faça login novamente.');
            } else {
                console.error('❌ Failed to fetch users, status:', response.status);
            }
        } catch (error) {
            console.error('💥 Error fetching users:', error);
        }
    };

    const login = async (email: string, password: string): Promise<boolean> => {
        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();
            console.log('🔐 Login response:', { ok: response.ok, hasToken: !!data.token, hasUser: !!data.user });

            if (!response.ok) {
                showNotification('error', data.message || 'Erro ao realizar login');
                return false;
            }

            const userData = { ...data.user, id: data.user.id.toString() }; // Ensure ID string
            setUser(userData);
            safeSetItem('ecclesia_user_session', userData);
            localStorage.setItem('ecclesia_token', data.token); // Store token directly (not JSON.stringify)

            console.log('✅ Token saved to localStorage');
            console.log('Token preview:', data.token.substring(0, 50) + '...');

            showNotification('success', `Bem-vindo de volta, ${userData.name}!`);
            return true;
        } catch (error) {
            console.error('Login error:', error);
            showNotification('error', 'Erro de conexão com o servidor');
            return false;
        }
    };

    const logout = () => {
        setUser(null);
        setUsersList([]);
        localStorage.removeItem('ecclesia_user_session');
        localStorage.removeItem('ecclesia_token');
        showNotification('success', 'Logout realizado com sucesso');
    };

    const addUser = async (newUser: Omit<User, 'id'>) => {
        // This function is for admin user creation, calling the API
        try {
            const token = localStorage.getItem('ecclesia_token');
            const response = await fetch('/api/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ ...newUser, password: (newUser as any).password || 'defaultPassword123' }),
            });

            if (response.ok) {
                showNotification('success', 'Usuário criado com sucesso');
                fetchUsers(); // Refresh list
            } else {
                showNotification('error', 'Erro ao criar usuário');
            }
        } catch (error) {
            showNotification('error', 'Erro ao criar usuário');
        }
    };

    const updateUser = async (id: string, updates: Partial<User> & { password?: string }) => {
        try {
            const token = localStorage.getItem('ecclesia_token');
            const response = await fetch(`/api/users/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(updates),
            });

            if (response.ok) {
                showNotification('success', 'Usuário atualizado com sucesso');
                fetchUsers(); // Refresh list
            } else {
                showNotification('error', 'Erro ao atualizar usuário');
            }
        } catch (error) {
            showNotification('error', 'Erro ao atualizar usuário');
        }
    };

    const deleteUser = async (id: string) => {
        try {
            const token = localStorage.getItem('ecclesia_token');
            const response = await fetch(`/api/users/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
            });

            if (response.ok) {
                showNotification('success', 'Usuário removido com sucesso');
                fetchUsers(); // Refresh list
            } else {
                showNotification('error', 'Erro ao remover usuário');
            }
        } catch (error) {
            showNotification('error', 'Erro ao remover usuário');
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, usersList, addUser, updateUser, deleteUser }}>
            {children}
        </AuthContext.Provider>
    );
};
