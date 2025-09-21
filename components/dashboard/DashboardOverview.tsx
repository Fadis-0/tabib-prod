
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { StatCard } from './StatCard';
import { UpcomingAppointments } from './UpcomingAppointments';
import { WeeklySchedule } from './WeeklySchedule';
import { StatCardSkeleton } from './StatCardSkeleton';
import { useLoader } from '../../LoaderProvider';
import { useAuth } from '../../AuthContext';
import { supabase } from '../../supabaseClient';

export const DashboardOverview: React.FC = () => {
    const { t } = useTranslation();
    const { doctor } = useAuth();
    const [loading, setLoading] = useState(true);
    const { withLoading } = useLoader();
    const [stats, setStats] = useState({
        todaysAppointments: 0,
        newPatientsMonth: 0,
        totalPatients: 0,
    });

    useEffect(() => {
        const fetchStats = async () => {
            if (!doctor) return;
            setLoading(true);

            const { data: appointments, error: appointmentsError } = await supabase
                .from('appointments')
                .select('patient_id, appointment_time')
                .eq('doctor_id', doctor.id);

            if (appointmentsError) {
                console.error('Error fetching appointments', appointmentsError);
                setLoading(false);
                return;
            }

            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);

            const todaysAppointments = appointments.filter(a => {
                const apptDate = new Date(a.appointment_time);
                return apptDate >= today && apptDate < tomorrow;
            }).length;

            const patientIds = [...new Set(appointments.map(a => a.patient_id))];
            const totalPatients = patientIds.length;

            const newPatientsMonth = patientIds.filter(patientId => {
                const firstAppointment = appointments
                    .filter(a => a.patient_id === patientId)
                    .sort((a, b) => new Date(a.appointment_time).getTime() - new Date(b.appointment_time).getTime())[0];
                
                if (firstAppointment) {
                    const firstAppointmentDate = new Date(firstAppointment.appointment_time);
                    return firstAppointmentDate >= monthStart;
                }
                return false;
            }).length;

            setStats({
                todaysAppointments,
                newPatientsMonth,
                totalPatients,
            });
            setLoading(false);
        };

        withLoading(fetchStats());
    }, [doctor, withLoading]);

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-2">{t('dashboard_overview')}</h1>
            <p className="text-slate-400 mb-8">{t('heres_a_snapshot_of_your_practice_today')}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {loading ? (
                    <>
                        <StatCardSkeleton />
                        <StatCardSkeleton />
                        <StatCardSkeleton />
                    </>
                ) : (
                    <>
                        <StatCard 
                            icon="calendar-days" 
                            title={t('todays_appointments')} 
                            value={stats.todaysAppointments.toString()} 
                        />
                        <StatCard 
                            icon="user-plus" 
                            title={t('new_patients_month')} 
                            value={stats.newPatientsMonth.toString()} 
                        />
                        <StatCard 
                            icon="users" 
                            title={t('total_patients')} 
                            value={stats.totalPatients.toString()} 
                        />
                    </>
                )}
            </div>

            <div className="mt-6">
                <WeeklySchedule />
            </div>
        </div>
    );
};

