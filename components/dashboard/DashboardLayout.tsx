import React from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { NewIcon as Icon } from '../NewIcon';
import { useAuth } from '../../AuthContext';
import { supabase } from '../../supabaseClient';

interface DashboardLayoutProps {
    children: React.ReactNode;
}

const NavItem = ({ icon, label, isActive, onClick }: { icon: React.ComponentProps<typeof Icon>['name'], label: string, isActive: boolean, onClick: () => void }) => (
    <button
        onClick={onClick}
        className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
            isActive
                ? 'bg-cyan-500/20 text-cyan-300'
                : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
        }`}
    >
        <Icon name={icon} className="w-5 h-5 me-3" />
        <span>{label}</span>
    </button>
);

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
    const { t } = useTranslation();
    const { doctor, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    const activePage = location.pathname.split('/').pop() || 'overview';

    return (
        <div className="flex min-h-screen">
            {/* Sidebar */}
            <aside className={`fixed top-0 h-full w-[var(--sidebar-width)] bg-slate-800/30 p-6 flex flex-col z-40 start-0 border-e border-slate-700/50`}>
                <button onClick={() => navigate('/')} className="flex items-center gap-3 mb-10 cursor-pointer">
                    <span className="text-2xl font-bold text-white">{t('docbook')}</span>
                </button>

                {/* Doctor Profile */}
                {doctor && (
                    <div className="mb-10 text-center">
                        <div className="w-24 h-24 rounded-full mx-auto border-4 border-slate-600 mb-4 bg-slate-700 flex items-center justify-center">
                            {doctor.image_url ? (
                                <img src={doctor.image_url} alt={doctor.name} className="w-full h-full rounded-full object-cover" />
                            ) : (
                                <Icon name="user" className="w-12 h-12 text-slate-400" />
                            )}
                        </div>
                        <h2 className="text-lg font-semibold text-white">{doctor.name}</h2>
                        <p className="text-sm text-cyan-400">{t(doctor.specialty?.name)}</p>
                    </div>
                )}
                
                {/* Navigation */}
                <nav className="flex-1 space-y-2">
                    <NavItem icon="layout-dashboard" label={t('overview')} isActive={activePage === 'overview'} onClick={() => navigate('/dashboard/overview')} />
                    <NavItem icon="calendar-days" label={t('appointments')} isActive={activePage === 'appointments'} onClick={() => navigate('/dashboard/appointments')} />
                    <NavItem icon="users" label={t('patients')} isActive={activePage === 'patients'} onClick={() => navigate('/dashboard/patients')} />
                    
                    <NavItem icon="settings" label={t('settings')} isActive={activePage === 'settings'} onClick={() => navigate('/dashboard/settings')} />
                </nav>

                {/* Logout */}
                <div>
                     <NavItem icon="log-out" label={t('log_out')} isActive={false} onClick={handleLogout} />
                </div>
            </aside>

            {/* Main Content */}
            <main className={`flex-1 p-8 ms-[var(--sidebar-width)]`}>
                {children}
            </main>
        </div>
    );
};
