import React, { createContext, useContext, useState, useEffect } from 'react';
import { Post, Event, Ministry, Comment, ContactMessage, Leader, GlobalNotification, SiteStats, GalleryAlbum, GalleryImage } from '../types';
import { useAuth } from './AuthContext';
import { useNotification } from './NotificationContext';

export interface ContentContextType {
    posts: Post[];
    addPost: (post: Omit<Post, 'id' | 'date' | 'reactions'>) => void;
    updatePost: (id: string, post: Partial<Post>) => void;
    deletePost: (id: string) => void;
    togglePostReaction: (id: string, type: 'like' | 'love') => void;

    events: Event[];
    addEvent: (event: Omit<Event, 'id' | 'reactions'>) => void;
    updateEvent: (id: string, event: Partial<Event>) => void;
    deleteEvent: (id: string) => void;
    toggleEventReaction: (id: string, type: 'like' | 'love') => void;

    ministries: Ministry[];
    addMinistry: (ministry: Omit<Ministry, 'id'>) => void;
    updateMinistry: (id: string, ministry: Partial<Ministry>) => void;
    deleteMinistry: (id: string) => void;

    comments: Comment[];
    addComment: (postId: string, content: string, parentCommentId?: string) => void;
    deleteComment: (id: string) => void;
    toggleCommentFlag: (id: string) => void;
    toggleCommentReaction: (id: string, type: 'like' | 'love') => void;

    messages: ContactMessage[];
    addMessage: (msg: Omit<ContactMessage, 'id' | 'date' | 'read'>) => void;
    markMessageRead: (id: string) => void;
    deleteMessage: (id: string) => void;

    leaders: Leader[];
    addLeader: (leader: Omit<Leader, 'id'>) => void;
    updateLeader: (id: string, leader: Partial<Leader>) => void;
    deleteLeader: (id: string) => void;

    globalNotifications: GlobalNotification[];
    updateGlobalNotification: (id: string, data: Partial<GlobalNotification>) => void;
    deleteGlobalNotification: (id: string) => void;
    addGlobalNotification: (data: Omit<GlobalNotification, 'id' | 'createdAt'>) => void;

    albums: GalleryAlbum[];
    addAlbum: (album: Omit<GalleryAlbum, 'id' | 'createdAt'>) => void;
    updateAlbum: (id: string, album: Partial<GalleryAlbum>) => void;
    deleteAlbum: (id: string) => void;

    stats: SiteStats | null;
    refreshStats: () => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const useContent = () => {
    const context = useContext(ContentContext);
    if (!context) throw new Error('useContent must be used within ContentProvider');
    return context;
};

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user } = useAuth();
    const { showNotification } = useNotification();

    const [posts, setPosts] = useState<Post[]>([]);
    const [events, setEvents] = useState<Event[]>([]);
    const [ministries, setMinistries] = useState<Ministry[]>([]);
    const [comments, setComments] = useState<Comment[]>([]);
    const [messages, setMessages] = useState<ContactMessage[]>([]);
    const [leaders, setLeaders] = useState<Leader[]>([]);
    const [globalNotifications, setGlobalNotifications] = useState<GlobalNotification[]>([]);
    const [stats, setStats] = useState<SiteStats | null>(null);
    const [activeNotifications, setActiveNotifications] = useState<GlobalNotification[]>([]);
    const [albums, setAlbums] = useState<GalleryAlbum[]>([]);

    const getToken = () => localStorage.getItem('ecclesia_token');

    // Fetch initial data
    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = getToken();
                const headers: any = {};
                if (token) headers['Authorization'] = `Bearer ${token}`;

                const [postsRes, eventsRes, ministriesRes, commentsRes, leadersRes, messagesRes, albumsRes, notifsRes, activeRes] = await Promise.all([
                    fetch('/api/posts'),
                    fetch('/api/events'),
                    fetch('/api/ministries'),
                    fetch('/api/comments'),
                    fetch('/api/leaders'),
                    fetch('/api/messages', { headers }), // Messages require auth
                    fetch('/api/gallery'),
                    fetch('/api/notifications'),
                    fetch('/api/notifications/active')
                ]);

                if (postsRes.ok) setPosts(await postsRes.json());
                if (eventsRes.ok) setEvents(await eventsRes.json());
                if (ministriesRes.ok) setMinistries(await ministriesRes.json());
                if (commentsRes.ok) setComments(buildCommentTree(await commentsRes.json()));
                if (leadersRes.ok) setLeaders(await leadersRes.json());
                if (albumsRes.ok) setAlbums(await albumsRes.json());
                if (notifsRes.ok) setGlobalNotifications(await notifsRes.json());
                if (activeRes.ok) setActiveNotifications(await activeRes.json());

                if (messagesRes.ok) {
                    const data = await messagesRes.json();
                    setMessages(data);
                    console.log('✅ Messages loaded:', data.length);
                } else {
                    console.warn('⚠️ Failed to load messages:', messagesRes.status);
                }

                // Stats (if Admin)
                if (token) {
                    const statsRes = await fetch('/api/stats', { headers });
                    if (statsRes.ok) setStats(await statsRes.json());
                }

                // Increment Visit (Once per session-ish, but simple for now: every mount)
                fetch('/api/stats/visit', { method: 'POST' }).catch(() => { });

            } catch (error) {
                console.error('ContentContext: Error fetching content:', error);
                showNotification('error', 'Erro ao carregar conteúdo do servidor.');
            }
        };

        fetchData();
    }, []);

    // --- GENERIC API HELPER ---
    const apiCall = async (url: string, method: string, body?: any) => {
        const token = getToken();
        const headers: any = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;

        try {
            const res = await fetch(url, { method, headers, body: JSON.stringify(body) });
            if (!res.ok) throw new Error(res.statusText);
            return await res.json();
        } catch (error) {
            console.error(`API Error ${method} ${url}:`, error);
            throw error;
        }
    };

    // --- POSTS ---
    const addPost = async (newPost: Omit<Post, 'id' | 'date' | 'reactions'>) => {
        try {
            const post = await apiCall('/api/posts', 'POST', {
                ...newPost,
                date: new Date().toISOString()
            });
            setPosts([post, ...posts]);
            showNotification('success', 'Publicação criada!');
        } catch { showNotification('error', 'Erro ao criar publicação'); }
    };

    const updatePost = async (id: string, updatedPost: Partial<Post>) => {
        try {
            const post = await apiCall(`/api/posts/${id}`, 'PUT', updatedPost);
            setPosts(posts.map(p => p.id === id ? post : p));
            showNotification('success', 'Publicação atualizada!');
        } catch { showNotification('error', 'Erro ao atualizar publicação'); }
    };

    const deletePost = async (id: string) => {
        try {
            await apiCall(`/api/posts/${id}`, 'DELETE');
            setPosts(posts.filter(p => p.id !== id));
            showNotification('success', 'Publicação removida!');
        } catch { showNotification('error', 'Erro ao remover publicação'); }
    };

    const togglePostReaction = async (id: string, type: 'like' | 'love') => {
        try {
            // Optimistic
            setPosts(prev => prev.map(p => p.id === id ? { ...p, [type === 'like' ? 'likes' : 'loves']: p[type === 'like' ? 'likes' : 'loves'] + 1 } : p));
            await apiCall(`/api/posts/${id}/react`, 'PATCH', { type });
        } catch { /* Rollback usually, but keeping simple */ }
    };

    // --- EVENTS ---
    const addEvent = async (newEvent: Omit<Event, 'id' | 'reactions'>) => {
        try {
            const event = await apiCall('/api/events', 'POST', newEvent);
            setEvents([...events, event]);
            showNotification('success', 'Evento criado!');
        } catch { showNotification('error', 'Erro ao criar evento'); }
    };

    const updateEvent = async (id: string, updatedEvent: Partial<Event>) => {
        try {
            const event = await apiCall(`/api/events/${id}`, 'PUT', updatedEvent);
            setEvents(events.map(e => e.id === id ? event : e));
            showNotification('success', 'Evento atualizado!');
        } catch { showNotification('error', 'Erro ao atualizar evento'); }
    };

    const deleteEvent = async (id: string) => {
        try {
            await apiCall(`/api/events/${id}`, 'DELETE');
            setEvents(events.filter(e => e.id !== id));
            showNotification('success', 'Evento removido!');
        } catch { showNotification('error', 'Erro ao remover evento'); }
    };

    const toggleEventReaction = async (id: string, type: 'like' | 'love') => {
        try {
            setEvents(prev => prev.map(e => e.id === id ? { ...e, [type === 'like' ? 'likes' : 'loves']: e[type === 'like' ? 'likes' : 'loves'] + 1 } : e));
            await apiCall(`/api/events/${id}/react`, 'PATCH', { type });
        } catch { }
    };

    // --- MINISTRIES ---
    const addMinistry = async (newMinistry: Omit<Ministry, 'id'>) => {
        try {
            const min = await apiCall('/api/ministries', 'POST', newMinistry);
            setMinistries([...ministries, min]);
            showNotification('success', 'Ministério adicionado!');
        } catch { showNotification('error', 'Erro ao adicionar ministério'); }
    };

    const updateMinistry = async (id: string, updatedMinistry: Partial<Ministry>) => {
        try {
            const min = await apiCall(`/api/ministries/${id}`, 'PUT', updatedMinistry);
            setMinistries(ministries.map(m => m.id === id ? min : m));
            showNotification('success', 'Ministério atualizado!');
        } catch { showNotification('error', 'Erro ao atualizar ministério'); }
    };

    const deleteMinistry = async (id: string) => {
        try {
            await apiCall(`/api/ministries/${id}`, 'DELETE');
            setMinistries(ministries.filter(m => m.id !== id));
            showNotification('success', 'Ministério removido!');
        } catch { showNotification('error', 'Erro ao remover ministério'); }
    };

    // --- COMMENTS ---

    // Helper to listify flat comments into tree
    const buildCommentTree = (flatComments: any[]) => {
        const commentMap: { [key: string]: Comment } = {};
        const roots: Comment[] = [];

        // First pass: create map and initialize replies
        flatComments.forEach(c => {
            commentMap[c.id] = { ...c, replies: [] };
        });

        // Second pass: link children to parents
        flatComments.forEach(c => {
            if (c.parentId && commentMap[c.parentId]) {
                commentMap[c.parentId].replies.push(commentMap[c.id]);
            } else if (!c.parentId) {
                roots.push(commentMap[c.id]);
            }
            // Note: Orphaned comments (parentId exists but parent not found) are currently ignored to prevent display errors
        });

        // Optional: Sort replies by date if needed, but backend sort should suffice if processed in order
        return roots;
    };

    const addComment = async (postId: string, content: string, parentCommentId?: string) => {
        try {
            await apiCall('/api/comments', 'POST', {
                postId,
                content,
                author: user ? user.name : 'Visitante',
                parentId: parentCommentId
            });
            // Re-fetch to get correct nested structure from backend
            const commentsRes = await fetch('/api/comments');
            if (commentsRes.ok) {
                const flatComments = await commentsRes.json();
                setComments(buildCommentTree(flatComments));
            }

            showNotification('success', 'Comentário enviado!');
        } catch { showNotification('error', 'Erro ao enviar comentário'); }
    };

    const deleteComment = async (id: string) => {
        try {
            await apiCall(`/api/comments/${id}`, 'DELETE');
            setComments(comments.filter(c => c.id !== id));
            showNotification('success', 'Comentário removido!');
        } catch { showNotification('error', 'Erro ao remover comentário'); }
    };

    const toggleCommentReaction = async (id: string, type: 'like' | 'love') => {
        try {
            // Optimistic Update (Complex due to nesting) - For simplicity, we just call API and refetch or rely on API response
            // But deep state update is hard without a recursive reducer. 
            // Let's try a simple re-fetch for accuracy, or just update if it's a root comment.

            await apiCall(`/api/comments/${id}/react`, 'PATCH', { type });

            // Re-fetch comments to ensure all reaction counts (nested or root) are updated
            const commentsRes = await fetch('/api/comments');
            if (commentsRes.ok) {
                const flatComments = await commentsRes.json();
                setComments(buildCommentTree(flatComments));
            }

        } catch {
            showNotification('error', 'Erro ao reagir ao comentário');
        }
    };

    const toggleCommentFlag = (id: string) => { /* TODO */ };

    // --- MESSAGES ---
    const addMessage = async (msg: Omit<ContactMessage, 'id' | 'date' | 'read'>) => {
        try {
            const message = await apiCall('/api/messages', 'POST', msg);
            setMessages([...messages, message]);
            showNotification('success', 'Mensagem enviada com sucesso!');
        } catch { showNotification('error', 'Erro ao enviar mensagem'); }
    };

    const markMessageRead = async (id: string) => {
        try {
            await apiCall(`/api/messages/${id}/read`, 'PUT');
            setMessages(messages.map(m => m.id === id ? { ...m, read: true } : m));
        } catch { }
    };

    const deleteMessage = async (id: string) => {
        try {
            await apiCall(`/api/messages/${id}`, 'DELETE');
            setMessages(messages.filter(m => m.id !== id));
            showNotification('success', 'Mensagem excluída!');
        } catch { showNotification('error', 'Erro ao excluir mensagem'); }
    };

    // --- LEADERS ---
    const addLeader = async (leader: Omit<Leader, 'id'>) => {
        try {
            const newLeader = await apiCall('/api/leaders', 'POST', leader);
            setLeaders([...leaders, newLeader]);
            showNotification('success', 'Líder adicionado!');
        } catch { showNotification('error', 'Erro ao adicionar líder'); }
    };

    const updateLeader = async (id: string, leader: Partial<Leader>) => {
        try {
            const updated = await apiCall(`/api/leaders/${id}`, 'PUT', leader);
            setLeaders(leaders.map(l => l.id === id ? updated : l));
            showNotification('success', 'Líder atualizado!');
        } catch { showNotification('error', 'Erro ao atualizar líder'); }
    };

    const deleteLeader = async (id: string) => {
        try {
            await apiCall(`/api/leaders/${id}`, 'DELETE');
            setLeaders(leaders.filter(l => l.id !== id));
            showNotification('success', 'Líder removido!');
        } catch { showNotification('error', 'Erro ao remover líder'); }
    };

    // --- GLOBAL NOTIFICATIONS ---
    const addGlobalNotification = async (data: Omit<GlobalNotification, 'id' | 'createdAt'>) => {
        try {
            const notif = await apiCall('/api/notifications', 'POST', data);
            setGlobalNotifications([notif, ...globalNotifications]);
            showNotification('success', 'Notificação criada!');
        } catch { showNotification('error', 'Erro ao criar notificação'); }
    };

    const updateGlobalNotification = async (id: string, data: Partial<GlobalNotification>) => {
        try {
            const updated = await apiCall(`/api/notifications/${id}`, 'PATCH', data);
            setGlobalNotifications(globalNotifications.map(n => n.id === id ? updated : n));
            showNotification('success', 'Notificação atualizada!');
        } catch { showNotification('error', 'Erro ao atualizar notificação'); }
    };

    const deleteGlobalNotification = async (id: string) => {
        try {
            await apiCall(`/api/notifications/${id}`, 'DELETE');
            setGlobalNotifications(globalNotifications.filter(n => n.id !== id));
            showNotification('success', 'Notificação removida!');
        } catch { showNotification('error', 'Erro ao remover notificação'); }
    };

    // --- GALLERY ---
    const addAlbum = async (newAlbum: Omit<GalleryAlbum, 'id' | 'createdAt'>) => {
        try {
            const album = await apiCall('/api/gallery', 'POST', newAlbum);
            setAlbums([album, ...albums]);
            showNotification('success', 'Álbum criado!');
        } catch { showNotification('error', 'Erro ao criar álbum'); }
    };

    const updateAlbum = async (id: string, updatedAlbum: Partial<GalleryAlbum>) => {
        try {
            const album = await apiCall(`/api/gallery/${id}`, 'PUT', updatedAlbum);
            setAlbums(albums.map(a => a.id === id ? album : a));
            showNotification('success', 'Álbum atualizado!');
        } catch { showNotification('error', 'Erro ao atualizar álbum'); }
    };

    const deleteAlbum = async (id: string) => {
        try {
            await apiCall(`/api/gallery/${id}`, 'DELETE');
            setAlbums(albums.filter(a => a.id !== id));
            showNotification('success', 'Álbum removido!');
        } catch { showNotification('error', 'Erro ao remover álbum'); }
    };

    const refreshStats = async () => {
        try {
            const headers: any = {};
            const token = getToken();
            if (token) headers['Authorization'] = `Bearer ${token}`;
            const res = await fetch('/api/stats', { headers });
            if (res.ok) setStats(await res.json());
        } catch (error) { }
    };

    return (
        <ContentContext.Provider value={{
            posts, addPost, updatePost, deletePost, togglePostReaction,
            events, addEvent, updateEvent, deleteEvent, toggleEventReaction,
            ministries, addMinistry, updateMinistry, deleteMinistry,
            comments, addComment, deleteComment, toggleCommentFlag, toggleCommentReaction,
            messages, addMessage, markMessageRead, deleteMessage,
            leaders, addLeader, updateLeader, deleteLeader,
            globalNotifications, addGlobalNotification, updateGlobalNotification, deleteGlobalNotification,
            albums, addAlbum, updateAlbum, deleteAlbum,
            stats, refreshStats
        }}>
            {children}
        </ContentContext.Provider>
    );
};
