import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useAuth } from './contexts/AuthContext';

import Layout from './components/layout/Layout';
import AuthLayout from './components/auth/AuthLayout';
import ProtectedRoute from './components/auth/ProtectedRoute';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import UpdatePasswordPage from './pages/UpdatePasswordPage';
import DashboardPage from './pages/DashboardPage';
import AlunosPage from './pages/AlunosPage';
import ExerciciosPage from './pages/ExerciciosPage';
import AnalyticsPage from './pages/AnalyticsPage';
import AssistentesHubPage from './pages/AssistentesHubPage';
import AssistantEditPage from './pages/AssistantEditPage';
import SettingsPage from './pages/SettingsPage';

import { ToastProvider } from './contexts/ToastContext';
import { Loader2 } from 'lucide-react';

function App() {
    const { session, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="w-screen h-screen flex items-center justify-center bg-background">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <ToastProvider>
            <AnimatePresence mode="wait">
                <Routes location={location} key={location.pathname}>
                    {/* Rotas Públicas */}
                    <Route path="/" element={<LandingPage />} />
                    
                    {/* Rotas de Autenticação */}
                    <Route element={<AuthLayout />}>
                        <Route path="/login" element={session ? <Navigate to="/dashboard" /> : <LoginPage />} />
                        <Route path="/signup" element={session ? <Navigate to="/dashboard" /> : <SignUpPage />} />
                        <Route path="/forgot-password" element={session ? <Navigate to="/dashboard" /> : <ForgotPasswordPage />} />
                        <Route path="/update-password" element={<UpdatePasswordPage />} />
                    </Route>

                    {/* Rotas Protegidas (Painel) */}
                    <Route element={<ProtectedRoute />}>
                        <Route element={<Layout />}>
                            <Route path="/dashboard" element={<DashboardPage />} />
                            <Route path="/alunos" element={<AlunosPage />} />
                            <Route path="/exercicios" element={<ExerciciosPage />} />
                            <Route path="/analytics" element={<AnalyticsPage />} />
                            <Route path="/assistentes" element={<AssistentesHubPage />} />
                            <Route path="/assistentes/:assistantName" element={<AssistantEditPage />} />
                            <Route path="/settings" element={<SettingsPage />} />
                        </Route>
                    </Route>
                    
                    {/* Rota de fallback */}
                    <Route path="*" element={<Navigate to={session ? "/dashboard" : "/"} replace />} />
                </Routes>
            </AnimatePresence>
        </ToastProvider>
    );
}

export default App;
