import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { NewIcon as Icon } from '../components/NewIcon';
import { supabase } from '../supabaseClient';
import { useAuth } from '../AuthContext';

import { useNotification } from '../NotificationProvider';

export const LoginPage: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { session } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const { addNotification } = useNotification();

    useEffect(() => {
        if (session) {
            navigate('/dashboard');
        }
    }, [session, navigate]);

    const handleGoogleLogin = async () => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
        });
        if (error) {
            console.error('Error logging in with Google:', error);
            addNotification('error', t('notification_error_message'));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError(error.message);
            addNotification('error', t(error.message));
        } else {
            addNotification('success', t('notification_success_message'));
            navigate('/dashboard');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-slate-900 pt-24 md:pt-32">
            <Card className="w-full max-w-md p-8 bg-slate-800 border border-slate-700 shadow-2xl shadow-cyan-500/10">
                <div className="text-center mb-8">
                    <Icon name="heart" className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                    <h1 className="text-3xl font-bold text-white">{t('doctor_portal_login')}</h1>
                    <p className="text-slate-400 mt-2">{t('access_your_dashboard_to_manage_your_practice')}</p>
                </div>

                <Button onClick={handleGoogleLogin} variant="secondary" className="w-full !py-3 border-slate-600 hover:bg-slate-700">
                    <Icon name="google" className="w-5 h-5 mr-3" />
                    {t('sign_in_with_google')}
                </Button>

                <div className="my-6 flex items-center">
                    <div className="flex-grow border-t border-slate-600"></div>
                    <span className="mx-4 text-slate-400 text-sm">{t('or_continue_with_email')}</span>
                    <div className="flex-grow border-t border-slate-600"></div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Input id="email" label={t('email_address')} type="email" placeholder="you@example.com" required value={email} onChange={e => setEmail(e.target.value)} />
                    <Input id="password" label={t('password')} type="password" placeholder="••••••••" required value={password} onChange={e => setPassword(e.target.value)} />
                    {error && <p className="text-red-400 text-sm text-center">{error}</p>}
                    <Button type="submit" variant="primary" className="w-full !py-3">
                        {t('login')}
                    </Button>
                </form>

                <div className="text-center mt-6">
                    <p className="text-sm text-slate-400">
                        {t('dont_have_an_account')}{' '}
                        <button onClick={() => navigate('/signup')} className="font-semibold text-cyan-400 hover:text-cyan-300">
                            {t('sign_up_here')}
                        </button>
                    </p>
                </div>
            </Card>
        </div>
    );
};