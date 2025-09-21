import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { useTranslation } from 'react-i18next';
import { Card } from '../Card';
import { Button } from '../Button';
import { NewIcon as Icon } from '../NewIcon';
import { Patient, Appointment } from '../../types';
import { supabase } from '../../supabaseClient';
import { NewAppointmentModal } from './NewAppointmentModal';

interface PatientProfileModalProps {
    patient: Patient;
    onClose: () => void;
}

const DetailItem: React.FC<{ icon: React.ComponentProps<typeof Icon>['name'], label: string, value: string }> = ({ icon, label, value }) => (
    <div className="flex items-start gap-3">
        <Icon name={icon} className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
        <div>
            <p className="text-sm text-slate-400">{label}</p>
            <p className="text-white font-medium">{value}</p>
        </div>
    </div>
);

const statusStyles: Record<string, string> = {
    Completed: 'bg-green-500/20 text-green-300 border-green-500/30',
    Canceled: 'bg-red-500/20 text-red-300 border-red-500/30',
    Confirmed: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
    Pending: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
};

export const PatientProfileModal: React.FC<PatientProfileModalProps> = ({ patient, onClose }) => {
    const { t } = useTranslation();
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);
    const [isNewAppointmentModalOpen, setIsNewAppointmentModalOpen] = useState(false);

    const fetchAppointments = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('appointments')
            .select('*')
            .eq('patient_id', patient.id)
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
                patient: patient,
            }));
            setAppointments(formattedAppointments);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchAppointments();
    }, [patient.id]);

     useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    const modalContent = (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={onClose}>
            <Card className="w-full max-w-2xl p-8 bg-slate-900 border-cyan-400/50 relative max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
                <Button variant="ghost" className="absolute top-3 right-3 !p-2" onClick={onClose}>
                    <Icon name="x" className="w-6 h-6" />
                </Button>
                
                <div className="flex-shrink-0 flex items-center gap-6 mb-8 pb-6 border-b border-slate-700/50">
                    <div className="w-24 h-24 rounded-full border-4 border-slate-600 flex items-center justify-center bg-slate-700">
                        <Icon name="user" className="w-12 h-12 text-slate-400" />
                    </div>
                    <div>
                        <h2 className="text-4xl font-bold text-white">{patient.name}</h2>
                        <p className="text-cyan-400 text-lg">{t('patient_profile')}</p>
                    </div>
                </div>
                
                <div className="flex-grow overflow-y-auto pr-4 -mr-4">
                    <div className="space-y-8">
                        <Card className="!bg-slate-800/40 p-5">
                            <h3 className="font-semibold text-white text-xl mb-4">{t('contact_information')}</h3>
                            <div className="space-y-4">
                                <DetailItem icon="phone" label={t('phone')} value={patient.phone} />
                            </div>
                        </Card>
                        <Card className="!bg-slate-800/40 p-5 h-full">
                            <h3 className="font-semibold text-white text-xl mb-4">{t('appointment_history')}</h3>
                            {loading ? (
                                <div className="space-y-4">
                                    <div className="h-16 bg-slate-700/50 rounded-lg animate-pulse"></div>
                                    <div className="h-16 bg-slate-700/50 rounded-lg animate-pulse"></div>
                                    <div className="h-16 bg-slate-700/50 rounded-lg animate-pulse"></div>
                                </div>
                            ) : (
                            <ul className="space-y-4">
                                {appointments.map((item) => (
                                    <li key={item.id} className="p-4 bg-slate-900/40 rounded-lg flex items-center gap-4 hover:bg-slate-800/60 transition-colors duration-200">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${statusStyles[item.status]}`}>
                                            <Icon name={item.status === 'Completed' ? 'check-circle' : item.status === 'Canceled' ? 'x-circle' : 'clock'} className="w-6 h-6" />
                                        </div>
                                        <div className="flex-grow">
                                            <p className="font-bold text-white text-lg">{t(item.reason)}</p>
                                            <p className="text-slate-400">{item.date} at {item.time}</p>
                                        </div>
                                        <span className={`text-sm font-semibold px-3 py-1 rounded-full border ${statusStyles[item.status]}`}>
                                            {t(item.status)}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                            )}
                        </Card>
                    </div>
                </div>


                <div className="flex-shrink-0 mt-8 pt-6 border-t border-slate-700/50">
                    <Button variant="primary" size="lg" className="w-full" onClick={() => setIsNewAppointmentModalOpen(true)}>
                        <Icon name="calendar-plus" className="w-5 h-5 mr-2" />
                        {t('schedule_follow_up')}
                    </Button>
                </div>
            </Card>
            {isNewAppointmentModalOpen && (
                <NewAppointmentModal
                    onClose={() => setIsNewAppointmentModalOpen(false)}
                    onAppointmentCreated={() => {
                        setIsNewAppointmentModalOpen(false);
                        fetchAppointments();
                    }}
                    patient={patient}
                />
            )}
        </div>
    );

    return ReactDOM.createPortal(modalContent, document.body);
};
