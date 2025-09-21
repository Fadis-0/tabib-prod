
import React, { useState, Suspense, lazy, useCallback, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { LoaderProvider, useLoader } from './LoaderProvider';
import { SplashScreen } from './SplashScreen';
import { DirectionProvider } from './DirectionProvider';
import { useAuth } from './AuthContext';
import { supabase } from './supabaseClient';

const HomePage = lazy(() => import('./pages/HomePage').then(module => ({ default: module.HomePage })));
const DoctorSearchPage = lazy(() => import('./pages/DoctorSearchPage').then(module => ({ default: module.DoctorSearchPage })));
const DoctorDashboardPage = lazy(() => import('./pages/DoctorDashboardPage').then(module => ({ default: module.DoctorDashboardPage })));
const LoginPage = lazy(() => import('./pages/LoginPage').then(module => ({ default: module.LoginPage })));
const SignUpPage = lazy(() => import('./pages/SignUpPage').then(module => ({ default: module.SignUpPage })));

import { useTranslation } from 'react-i18next';

const AppContent: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { session, loading } = useAuth();
    const { withLoading } = useLoader();
    const { t } = useTranslation();

    const handleGoToSearch = useCallback((params: { query?: string, filters?: any } = {}) => {
        withLoading(new Promise(resolve => {
            navigate(`/search?query=${params.query || ''}&filters=${JSON.stringify(params.filters || {})}`);
            resolve(undefined);
        }));
    }, [withLoading, navigate]);

    const handleGoHome = useCallback(() => {
        withLoading(new Promise(resolve => {
            navigate('/');
            resolve(undefined);
        }));
    }, [withLoading, navigate]);
    
    const handleGoToDashboard = useCallback(() => {
        withLoading(new Promise(resolve => {
            if (session) {
                navigate('/dashboard');
            } else {
                navigate('/login');
            }
            resolve(undefined);
        }));
    }, [session, withLoading, navigate]);

    const handleGoToLogin = useCallback(() => {
        withLoading(new Promise(resolve => {
            navigate('/login');
            resolve(undefined);
        }));
    }, [withLoading, navigate]);

    const handleGoToSignUp = useCallback(() => {
        withLoading(new Promise(resolve => {
            navigate('/signup');
            resolve(undefined);
        }));
    }, [withLoading, navigate]);

    const handleLogin = useCallback(() => {
        withLoading(new Promise(resolve => {
            navigate('/dashboard');
            resolve(undefined);
        }));
    }, [withLoading, navigate]);

    const handleLogout = useCallback(async () => {
        await withLoading(supabase.auth.signOut());
        navigate('/');
    }, [withLoading, navigate]);

    const showHeader = !location.pathname.startsWith('/dashboard');

    if (loading) {
        return <div>{t('loading')}</div>;
    }

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200">
            {showHeader && <Header 
                isLoggedIn={!!session}
            />}
            <main>
                <Suspense fallback={<div></div>}>
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/search" element={<DoctorSearchPage />} />
                        <Route path="/dashboard/*" element={session ? <DoctorDashboardPage /> : <LoginPage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/signup" element={<SignUpPage />} />
                    </Routes>
                </Suspense>
            </main>
            <style>{`
                :root {
                    --sidebar-width: 280px;
                }
                .form-checkbox {
                    -webkit-appearance: none;
                    -moz-appearance: none;
                    appearance: none;
                    width: 1.25em;
                    height: 1.25em;
                    border: 1px solid rgb(71 85 105);
                    border-radius: 0.25rem;
                    display: inline-block;
                    position: relative;
                    cursor: pointer;
                }
                .form-checkbox:checked {
                    background-color: #06b6d4;
                    border-color: #06b6d4;
                }
                .form-checkbox:checked::after {
                    content: '✓';
                    font-size: 0.9em;
                    color: white;
                    position: absolute;
                    left: 50%;
                    top: 50%;
                    transform: translate(-50%, -50%);
                }
            `}</style>
        </div>
    );
};

import { NotificationProvider } from './NotificationProvider';

const App: React.FC = () => {
    const [showSplash, setShowSplash] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setShowSplash(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <LoaderProvider>
            <NotificationProvider>
                <DirectionProvider />
                {showSplash && <SplashScreen />}
                <AppContent />
            </NotificationProvider>
        </LoaderProvider>
    );
};

export default App;
