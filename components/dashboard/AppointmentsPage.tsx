import React, { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../Button';
import { NewIcon as Icon } from '../NewIcon';
import { AppointmentDetailModal } from './AppointmentDetailModal';
import { NewAppointmentModal } from './NewAppointmentModal';
import { supabase } from '../../supabaseClient';
import { Appointment } from '../../types';
import { ListPageLayout } from './ListPageLayout';
import { ListItem } from './ListItem';
import { ListItemSkeleton } from './ListItemSkeleton';

type AppointmentStatus = 'Pending' | 'Confirmed' | 'Upcoming' | 'Completed' | 'Canceled';

const statusStyles: Record<AppointmentStatus, string> = {
    Pending: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    Confirmed: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
    Upcoming: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    Completed: 'bg-green-500/20 text-green-300 border-green-500/30',
    Canceled: 'bg-red-500/20 text-red-300 border-red-500/30',
};

export const AppointmentsPage: React.FC = () => {
    const { t } = useTranslation();
    const [filter, setFilter] = useState<AppointmentStatus | 'All'>('All');
    const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
    const [isNewModalOpen, setIsNewModalOpen] = useState(false);
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshCounter, setRefreshCounter] = useState(0);

    const fetchAppointments = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('appointments')
            .select(`
                id,
                appointment_time,
                reason_for_visit,
                status,
                patients (*)
            `)
            .order('appointment_time', { ascending: false });

        if (error) {
            console.error('Error fetching appointments:', error);
        } else {
            const formattedAppointments = data.map((appt: any) => ({
                id: appt.id,
                date: new Date(appt.appointment_time).toLocaleDateString(),
                time: new Date(appt.appointment_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                reason: appt.reason_for_visit,
                status: appt.status.charAt(0).toUpperCase() + appt.status.slice(1),
                patient: {
                    id: appt.patients.id,
                    name: appt.patients.name,
                    email: appt.patients.email,
                    phone: appt.patients.phone_number,
                    lastVisit: 'N/A', // This would need to be calculated
                    emergencyContact: { name: 'N/A', relation: 'N/A', phone: 'N/A' },
                    appointmentHistory: [],
                }
            }));
            setAppointments(formattedAppointments);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchAppointments();
    }, [refreshCounter]);

    const filteredAppointments = useMemo(() => {
        if (filter === 'All') return appointments;
        return appointments.filter(appt => appt.status === filter);
    }, [filter, appointments]);
    
    const filters: (AppointmentStatus | 'All')[] = ['All', 'Pending', 'Confirmed', 'Completed', 'Canceled'];

    const renderFilters = () => (
        <div className="flex items-center gap-2">
            {filters.map(f => (
                <Button
                    key={f}
                    variant={filter === f ? 'secondary' : 'ghost'}
                    className={`!py-1.5 !px-3 !text-sm ${filter === f ? '!bg-slate-600/50' : ''}`}
                    onClick={() => setFilter(f)}
                >
                   {t(f)}
                </Button>
            ))}
        </div>
    );

    const renderActions = () => (
        <Button onClick={() => setIsNewModalOpen(true)}>
            <Icon name="plus" className="w-4 h-4 mr-2" />
            {t('new_appointment')}
        </Button>
    );

    return (
        <>
            <ListPageLayout
                title={t('appointments')}
                subtitle={t('manage_your_schedule_and_view_appointment_details')}
                filters={renderFilters()}
                actions={renderActions()}
                isLoading={loading}
                hasData={filteredAppointments.length > 0}
                skeleton={<>
                    <ListItemSkeleton />
                    <ListItemSkeleton />
                    <ListItemSkeleton />
                </>}
            >
                {filteredAppointments.map(appt => (
                    <ListItem
                        key={appt.id}
                        onClick={() => setSelectedAppointment(appt)}
                        avatar={<div className="w-12 h-12 rounded-full border-2 border-slate-600 flex items-center justify-center bg-slate-700'">
                        <Icon name="user" className="w-6 h-6 text-slate-400" />
                        </div>}                        title={appt.patient.name}
                        subtitle={t(appt.reason)}
                        details={<>
                            <div className="flex items-center gap-2 text-slate-300">
                                <Icon name="calendar-days" className="w-4 h-4" />
                                <span>{appt.date}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-300">
                                <Icon name="clock" className="w-4 h-4" />
                                <span>{appt.time}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-300">
                                <Icon name="key" className="w-4 h-4" />
                                <span className="font-mono text-xs">{appt.id.substring(0, 8)}</span>
                            </div>
                        </>}
                        actions={<>
                            <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${statusStyles[appt.status as AppointmentStatus]}`}>
                                {t(appt.status)}
                            </span>
                            <Button variant="ghost" className="!p-2" onClick={(e) => { e.stopPropagation(); setSelectedAppointment(appt); }}>
                                <Icon name="more-vertical" className="w-5 h-5" />
                            </Button>
                        </>}
                    />
                ))}
            </ListPageLayout>
            
            {selectedAppointment && (
                <AppointmentDetailModal 
                    appointment={selectedAppointment}
                    onClose={() => setSelectedAppointment(null)}
                    onStatusChange={() => setRefreshCounter(c => c + 1)}
                />
            )}

            {isNewModalOpen && (
                <NewAppointmentModal
                    onClose={() => setIsNewModalOpen(false)}
                    onAppointmentCreated={() => {
                        setIsNewModalOpen(false);
                        setRefreshCounter(c => c + 1);
                    }}
                />
            )}
        </>
    );
};