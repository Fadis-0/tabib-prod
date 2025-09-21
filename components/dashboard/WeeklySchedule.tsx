import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Card } from '../Card';
import { useAuth } from '../../AuthContext';
import { supabase } from '../../supabaseClient';
import { Appointment } from '../../types';
import { Skeleton } from '../Skeleton';
import { Button } from '../Button';
import { AppointmentDetailModal } from './AppointmentDetailModal';
import { NewIcon as Icon } from '../NewIcon';

type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Canceled';

const statusStyles: Record<AppointmentStatus, string> = {
    Pending: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    Confirmed: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
    Completed: 'bg-green-500/20 text-green-300 border-green-500/30',
    Canceled: 'bg-red-500/20 text-red-300 border-red-500/30',
};

export const WeeklySchedule: React.FC = () => {
    const { t } = useTranslation();
    const { doctor } = useAuth();
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
    const [refreshCounter, setRefreshCounter] = useState(0);

    useEffect(() => {
        const fetchAppointments = async () => {
            if (!doctor) return;
            setLoading(true);

            const firstDay = new Date(currentDate);
            firstDay.setDate(firstDay.getDate() - firstDay.getDay());
            firstDay.setHours(0, 0, 0, 0);
            const lastDay = new Date(firstDay);
            lastDay.setDate(lastDay.getDate() + 6);
            lastDay.setHours(23, 59, 59, 999);

            const { data, error } = await supabase
                .from('appointments')
                .select('*, patients:patient_id(*)')
                .eq('doctor_id', doctor.id)
                .gte('appointment_time', firstDay.toISOString())
                .lte('appointment_time', lastDay.toISOString())
                .order('appointment_time', { ascending: true });

            if (error) {
                console.error('Error fetching appointments', error);
            } else if (data) {
                const formattedData = data.map((d: any) => ({
                    ...d,
                    date: new Date(d.appointment_time).toLocaleDateString(),
                    time: new Date(d.appointment_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    reason: d.reason_for_visit,
                    status: d.status.charAt(0).toUpperCase() + d.status.slice(1),
                    patient: {
                        id: d.patients.id,
                        name: d.patients.name,
                        email: d.patients.email,
                        phone: d.patients.phone_number,
                    }
                }));
                setAppointments(formattedData);
            }
            setLoading(false);
        };

        fetchAppointments();
    }, [doctor, currentDate, refreshCounter]);

    const formatTime = (time: string) => {
        return new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const goToPreviousWeek = () => {
        const newDate = new Date(currentDate);
        newDate.setDate(newDate.getDate() - 7);
        setCurrentDate(newDate);
    };

    const goToNextWeek = () => {
        const newDate = new Date(currentDate);
        newDate.setDate(newDate.getDate() + 7);
        setCurrentDate(newDate);
    };

    const goToToday = () => {
        setCurrentDate(new Date());
    };

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <>
            <Card className="p-6 h-full">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-white">{t('weekly_schedule')}</h2>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" onClick={goToPreviousWeek}><Icon name="arrow-left" className="w-5 h-5 rtl:rotate-180" /></Button>
                        <Button variant="secondary" onClick={goToToday}>{t('Today')}</Button>
                        <Button variant="ghost" onClick={goToNextWeek}><Icon name="arrow-right" className="w-5 h-5 rtl:rotate-180" /></Button>
                    </div>
                </div>
                <div className="flex justify-center items-center gap-4 mb-4">
                    {Object.entries(statusStyles).map(([status, style]) => (
                        <div key={status} className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${style.split(' ')[0]}`}></div>
                            <span className="text-sm text-slate-300">{t(status)}</span>
                        </div>
                    ))}
                </div>
                {loading ? (
                    <div className="grid grid-cols-7 gap-2">
                        {days.map(day => (
                            <div key={day} className="bg-slate-800/40 p-3 rounded-lg">
                                <Skeleton className="h-6 w-1-2 mx-auto" />
                                <div className="mt-2 space-y-2">
                                    <Skeleton className="h-12" />
                                    <Skeleton className="h-12" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-7 gap-2">
                        {days.map((day, index) => {
                            const date = new Date(currentDate);
                            date.setDate(date.getDate() - date.getDay() + index);
                            const isToday = date.getDate() === new Date().getDate() && date.getMonth() === new Date().getMonth();

                            return (
                                <div key={day} className={`p-3 rounded-lg ${isToday ? 'bg-slate-700/50' : 'bg-slate-800/40'}`}>
                                    <p className={`font-semibold mb-5 text-white text-center ${isToday ? 'text-cyan-400' : ''}`}>
                                        {t(day)} <span className="text-xs">{date.getDate()}</span>
                                    </p>
                                    <div className="mt-2 space-y-2">
                                        {appointments
                                            .filter(appt => new Date(appt.appointment_time).getDay() === index)
                                            .map(appt => (
                                                <div key={appt.id} className={`p-2 rounded-lg text-xs cursor-pointer hover:bg-slate-600/50 ${statusStyles[appt.status as AppointmentStatus]}`}
                                                    onClick={() => setSelectedAppointment(appt)}>
                                                    <p className="font-semibold text-white truncate">{appt.patient.name}</p>
                                                    <p>{formatTime(appt.appointment_time)}</p>
                                                </div>
                                            ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </Card>
            {selectedAppointment && (
                <AppointmentDetailModal 
                    appointment={selectedAppointment}
                    onClose={() => setSelectedAppointment(null)}
                    onStatusChange={() => setRefreshCounter(c => c + 1)}
                />
            )}
        </>
    );
};