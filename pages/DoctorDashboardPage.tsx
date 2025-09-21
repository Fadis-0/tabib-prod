import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { DashboardOverview } from '../components/dashboard/DashboardOverview';
import { AppointmentsPage } from '../components/dashboard/AppointmentsPage';
import { PatientsPage } from '../components/dashboard/PatientsPage';
import { MessagesPage } from '../components/dashboard/MessagesPage';
import { SettingsPage } from '../components/dashboard/SettingsPage';

import { useTranslation } from 'react-i18next';
import { useAuth } from '../AuthContext';

export const DoctorDashboardPage: React.FC = () => {
    const { doctor } = useAuth();
    const { t } = useTranslation();

    if (!doctor) return <div>{t('loading')}</div>;

    return (
        <DashboardLayout>
            <Routes>
                <Route path="overview" element={<DashboardOverview />} />
                <Route path="appointments" element={<AppointmentsPage />} />
                <Route path="patients" element={<PatientsPage />} />
                
                <Route path="settings" element={<SettingsPage key={doctor.image_url} doctor={doctor} />} />
                <Route path="*" element={<Navigate to="overview" />} />
            </Routes>
        </DashboardLayout>
    );
};