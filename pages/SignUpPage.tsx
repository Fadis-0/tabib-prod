import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { NewIcon as Icon } from '../components/NewIcon';
import { supabase } from '../supabaseClient';

import { useNotification } from '../NotificationProvider';

interface Specialty {
    id: string;
    name: string;
}

export const SignUpPage: React.FC = () => {
    const { t } = useTranslation();
    const [name, setName] = useState('');
    const [specialty, setSpecialty] = useState('');
    const [specialties, setSpecialties] = useState<Specialty[]>([]);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const { addNotification } = useNotification();

    useEffect(() => {
        const fetchSpecialties = async () => {
            const { data, error } = await supabase.from('specialties').select('id, name');
            if (error) {
                console.error('Error fetching specialties:', error);
                addNotification('error', t('notification_error_message'));
            } else {
                setSpecialties(data);
            }
        };
        fetchSpecialties();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    name,
                }
            }
        });

        if (error) {
            setError(error.message);
            addNotification('error', t(error.message));
        } else if (data.user) {
            const { error: updateError } = await supabase
                .from('doctors')
                .update({ specialty_id: specialty })
                .eq('id', data.user.id);
            
            if (updateError) {
                setError(updateError.message);
                addNotification('error', t(updateError.message));
            } else {
                addNotification('success', t('notification_success_message'));
                navigate('/login');
            }
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 pt-24 md:pt-32">
            <Card className="w-full max-w-md p-8">
                <div className="text-center mb-8">
                    <Icon name="user-plus" className="w-12 h-12 text-cyan-400 mx-auto mb-2" />
                    <h1 className="text-3xl font-bold text-white">{t('join_tabibi')}</h1>
                    <p className="text-slate-400 mt-3">{t('create_your_provider_account_to_get_started')}</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input id="fullName" label={t('full_name')} type="text" placeholder="Dr. John Doe" required value={name} onChange={e => setName(e.target.value)} />
                     <div>
                        <label htmlFor="specialty" className="block text-sm font-medium text-slate-300 mb-2">{t('specialty')}</label>
                        <select 
                            id="specialty"
                            required
                            value={specialty}
                            onChange={e => setSpecialty(e.target.value)}
                            className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300">
                            <option value="">{t('select_your_specialty')}</option>
                            {specialties.map(s => <option key={s.id} value={s.id}>{t(s.name)}</option>)}
                        </select>
                    </div>
                    <Input id="email" label={t('email_address')} type="email" placeholder="you@example.com" required value={email} onChange={e => setEmail(e.target.value)} />
                    <Input id="password" label={t('password')} type="password" placeholder={t('create_a_secure_password')} required value={password} onChange={e => setPassword(e.target.value)} />
                    {error && <p className="text-red-400 text-sm">{error}</p>}
                    <Button type="submit" variant="primary" className="w-full !py-3 !mt-6">
                        {t('create_account')}
                    </Button>
                </form>
                <div className="text-center mt-6">
                    <p className="text-sm text-slate-400">
                        {t('already_have_an_account')}{' '}
                        <button onClick={() => navigate('/login')} className="font-semibold text-cyan-400 hover:text-cyan-300">
                            {t('login_here')}
                        </button>
                    </p>
                </div>
            </Card>
        </div>
    );
};