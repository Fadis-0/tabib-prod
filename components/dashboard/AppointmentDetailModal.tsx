import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { useTranslation } from 'react-i18next';
import { Card } from '../Card';
import { Button } from '../Button';
import { NewIcon as Icon } from '../NewIcon';
import { Appointment } from '../../types';
import { supabase } from '../../supabaseClient';

import { useNotification } from '../../NotificationProvider';

interface AppointmentDetailModalProps {
    appointment: Appointment;
    onClose: () => void;
    onStatusChange: () => void;
}

export const AppointmentDetailModal: React.FC<AppointmentDetailModalProps> = ({ appointment, onClose, onStatusChange }) => {
    const { t } = useTranslation();
    const [status, setStatus] = useState(appointment.status);
    const [isLoading, setIsLoading] = useState(false);
    const { addNotification } = useNotification();

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    const handleUpdateStatus = async () => {
        setIsLoading(true);
        const { error } = await supabase
            .from('appointments')
            .update({ status: status.toLowerCase() })
            .eq('id', appointment.id);
        
        setIsLoading(false);
        if (error) {
            console.error('Error updating status:', error);
            addNotification('error', t('notification_error_message'));
        } else {
            addNotification('success', t('notification_success_message'));
            onStatusChange();
            onClose();
        }
    };

    const modalContent = (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={onClose}>
            <Card className="w-full max-w-xl p-6 bg-slate-900 border-cyan-400/50 relative" onClick={(e) => e.stopPropagation()}>
                <Button variant="ghost" className="absolute top-2 end-2 !p-2" onClick={onClose}>
                    <Icon name="x" className="w-5 h-5" />
                </Button>
                
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full border-4 border-slate-600 flex items-center justify-center bg-slate-700">
                        <Icon name="user" className="w-8 h-8 text-slate-400" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white">{appointment.patient.name}</h2>
                        <p className="text-cyan-400">{t('appointment_details')}</p>
                    </div>
                </div>

                <div className="space-y-4 text-slate-300">
                    <div className="flex justify-between items-center bg-slate-800/40 p-3 rounded-lg">
                        <span className="font-semibold text-slate-400">{t('date_and_time')}</span>
                        <span className="font-mono text-white">{appointment.date} at {appointment.time}</span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-800/40 p-3 rounded-lg">
                        <span className="font-semibold text-slate-400">{t('reason_for_visit')}</span>
                        <span className="text-white">{t(appointment.reason)}</span>
                    </div>
                     <div className="flex justify-between items-center bg-slate-800/40 p-3 rounded-lg">
                        <span className="font-semibold text-slate-400">{t('status')}</span>
                        <select 
                            value={status}
                            onChange={(e) => setStatus(e.target.value as Appointment['status'])}
                            className="bg-slate-700/50 border-slate-600/50 rounded-md p-1.5 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        >
                            <option value="Pending">{t('Pending')}</option>
                            <option value="Confirmed">{t('Confirmed')}</option>
                            <option value="Completed">{t('Completed')}</option>
                            <option value="Canceled">{t('Canceled')}</option>
                        </select>
                    </div>
                     {appointment.notes && (
                        <div className="bg-slate-800/40 p-3 rounded-lg">
                            <h4 className="font-semibold text-slate-400 mb-1">{t('notes')}</h4>
                            <p className="text-white text-sm">{appointment.notes}</p>
                        </div>
                    )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-700/50 flex justify-end">
                    <Button variant="primary" onClick={handleUpdateStatus} disabled={isLoading}>
                        {isLoading ? t('loading') : t('update_status')}
                    </Button>
                </div>
            </Card>
        </div>
    );

    return ReactDOM.createPortal(modalContent, document.body);
};