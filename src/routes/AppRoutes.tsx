import React, { Suspense } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { AdminLayout } from '../components/layout/AdminLayout';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

// Lazy Load Pages
const Home = React.lazy(() => import('../pages/Home').then(module => ({ default: module.Home })));
const About = React.lazy(() => import('../pages/About').then(module => ({ default: module.About })));
const Blog = React.lazy(() => import('../pages/Blog').then(module => ({ default: module.Blog })));
const PostDetail = React.lazy(() => import('../pages/PostDetail').then(module => ({ default: module.PostDetail })));
const Events = React.lazy(() => import('../pages/Events').then(module => ({ default: module.Events })));
const EventDetail = React.lazy(() => import('../pages/EventDetail').then(module => ({ default: module.EventDetail })));
const Ministries = React.lazy(() => import('../pages/Ministries').then(module => ({ default: module.Ministries })));
const Contact = React.lazy(() => import('../pages/Contact').then(module => ({ default: module.Contact })));
const Bible = React.lazy(() => import('../pages/Bible').then(module => ({ default: module.Bible })));
const MinistryDetail = React.lazy(() => import('../pages/MinistryDetail').then(module => ({ default: module.MinistryDetail })));
const Gallery = React.lazy(() => import('../pages/Gallery').then(module => ({ default: module.Gallery })));

// Lazy Load Admin Pages
const Login = React.lazy(() => import('../pages/admin/Login').then(module => ({ default: module.Login })));
const ForgotPassword = React.lazy(() => import('../pages/auth/ForgotPassword').then(module => ({ default: module.ForgotPassword })));
const ResetPassword = React.lazy(() => import('../pages/auth/ResetPassword').then(module => ({ default: module.ResetPassword })));
const Dashboard = React.lazy(() => import('../pages/admin/Dashboard').then(module => ({ default: module.Dashboard })));
const AdminPosts = React.lazy(() => import('../pages/admin/AdminPosts').then(module => ({ default: module.AdminPosts })));
const AdminEvents = React.lazy(() => import('../pages/admin/AdminEvents').then(module => ({ default: module.AdminEvents })));
const AdminMinistries = React.lazy(() => import('../pages/admin/AdminMinistries').then(module => ({ default: module.AdminMinistries })));
const AdminUsers = React.lazy(() => import('../pages/admin/AdminUsers').then(module => ({ default: module.AdminUsers })));
const AdminComments = React.lazy(() => import('../pages/admin/AdminComments').then(module => ({ default: module.AdminComments })));
const AdminMessages = React.lazy(() => import('../pages/admin/AdminMessages').then(module => ({ default: module.AdminMessages })));
const AdminSettings = React.lazy(() => import('../pages/admin/AdminSettings').then(module => ({ default: module.AdminSettings })));
const AdminAbout = React.lazy(() => import('../pages/admin/AdminAbout').then(module => ({ default: module.AdminAbout })));
const AdminLeaders = React.lazy(() => import('../pages/admin/AdminLeaders').then(module => ({ default: module.AdminLeaders })));
const AdminRegistrations = React.lazy(() => import('../pages/admin/AdminRegistrations').then(module => ({ default: module.AdminRegistrations })));
const AdminNotifications = React.lazy(() => import('../pages/admin/AdminNotifications').then(module => ({ default: module.AdminNotifications })));
const AdminGallery = React.lazy(() => import('../pages/admin/AdminGallery').then(module => ({ default: module.AdminGallery })));

// Loading Component
const PageLoader = () => (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
            <Loader2 className="animate-spin text-primary-600" size={48} />
            <p className="text-slate-500 font-medium animate-pulse">Carregando...</p>
        </div>
    </div>
);

// Protected Route Component
const ProtectedRoute = ({ children }: { children?: React.ReactNode }) => {
    const { user } = useAuth();
    if (!user) return <Navigate to="/admin/login" replace />;
    return <>{children}</>;
};

export const AppRoutes: React.FC = () => {
    return (
        <Suspense fallback={<PageLoader />}>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Layout><Home /></Layout>} />
                <Route path="/sobre" element={<Layout><About /></Layout>} />
                <Route path="/blog" element={<Layout><Blog /></Layout>} />
                <Route path="/blog/:id" element={<Layout><PostDetail /></Layout>} />
                <Route path="/eventos" element={<Layout><Events /></Layout>} />
                <Route path="/eventos/:id" element={<Layout><EventDetail /></Layout>} />
                <Route path="/ministerios" element={<Layout><Ministries /></Layout>} />
                <Route path="/ministerios/:id" element={<Layout><MinistryDetail /></Layout>} />
                <Route path="/biblia" element={<Layout><Bible /></Layout>} />
                <Route path="/galeria" element={<Layout><Gallery /></Layout>} />
                <Route path="/contato" element={<Layout><Contact /></Layout>} />

                {/* Admin Routes */}
                <Route path="/admin/login" element={<Login />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />

                <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

                <Route path="/admin/dashboard" element={
                    <ProtectedRoute>
                        <AdminLayout><Dashboard /></AdminLayout>
                    </ProtectedRoute>
                } />

                <Route path="/admin/posts" element={
                    <ProtectedRoute>
                        <AdminLayout><AdminPosts /></AdminLayout>
                    </ProtectedRoute>
                } />

                <Route path="/admin/events" element={
                    <ProtectedRoute>
                        <AdminLayout><AdminEvents /></AdminLayout>
                    </ProtectedRoute>
                } />

                <Route path="/admin/ministries" element={
                    <ProtectedRoute>
                        <AdminLayout><AdminMinistries /></AdminLayout>
                    </ProtectedRoute>
                } />

                <Route path="/admin/users" element={
                    <ProtectedRoute>
                        <AdminLayout><AdminUsers /></AdminLayout>
                    </ProtectedRoute>
                } />

                <Route path="/admin/comments" element={
                    <ProtectedRoute>
                        <AdminLayout><AdminComments /></AdminLayout>
                    </ProtectedRoute>
                } />

                <Route path="/admin/messages" element={
                    <ProtectedRoute>
                        <AdminLayout><AdminMessages /></AdminLayout>
                    </ProtectedRoute>
                } />

                <Route path="/admin/leaders" element={
                    <ProtectedRoute>
                        <AdminLayout><AdminLeaders /></AdminLayout>
                    </ProtectedRoute>
                } />

                <Route path="/admin/registrations" element={
                    <ProtectedRoute>
                        <AdminLayout><AdminRegistrations /></AdminLayout>
                    </ProtectedRoute>
                } />

                <Route path="/admin/about" element={
                    <ProtectedRoute>
                        <AdminLayout><AdminAbout /></AdminLayout>
                    </ProtectedRoute>
                } />

                <Route path="/admin/settings" element={
                    <ProtectedRoute>
                        <AdminLayout><AdminSettings /></AdminLayout>
                    </ProtectedRoute>
                } />

                <Route path="/admin/notifications" element={
                    <ProtectedRoute>
                        <AdminLayout><AdminNotifications /></AdminLayout>
                    </ProtectedRoute>
                } />

                <Route path="/admin/gallery" element={
                    <ProtectedRoute>
                        <AdminLayout><AdminGallery /></AdminLayout>
                    </ProtectedRoute>
                } />

                <Route path="/admin/*" element={
                    <ProtectedRoute>
                        <AdminLayout>
                            <div className="p-8 text-center text-slate-500">Página não encontrada.</div>
                        </AdminLayout>
                    </ProtectedRoute>
                } />

                {/* Public 404 Route */}
                <Route path="*" element={
                    <Layout>
                        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                            <h2 className="text-6xl font-bold text-slate-200 mb-4">404</h2>
                            <h3 className="text-2xl font-bold text-slate-900 mb-2">Página não encontrada</h3>
                            <p className="text-slate-500 mb-8">A página que você procura não existe ou foi movida.</p>
                            <Link to="/" className="bg-primary-600 text-white px-6 py-3 rounded-full font-bold hover:bg-primary-700 transition-colors shadow-lg">
                                Voltar para o Início
                            </Link>
                        </div>
                    </Layout>
                } />
            </Routes>
        </Suspense>
    );
};
