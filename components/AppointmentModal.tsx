import React, { useState, useEffect, useMemo } from 'react';
import ReactDOM from 'react-dom';
import { useTranslation } from 'react-i18next';
import { Doctor } from '../types';
import { Card } from './Card';
import { Button } from './Button';
import { NewIcon as Icon } from './NewIcon';
import { Input } from './Input';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { supabase } from '../supabaseClient';

import { useNotification } from '../NotificationProvider';

interface AppointmentModalProps {
  doctor: Doctor;
  onClose: () => void;
}

const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const AppointmentModal: React.FC<AppointmentModalProps> = ({ doctor, onClose }) => {
    const { t } = useTranslation();
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
    const [patientName, setPatientName] = useState('');
    const [patientPhone, setPatientPhone] = useState('');
    const [reasonForVisit, setReasonForVisit] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { addNotification } = useNotification();

    const availableDays = useMemo(() => {
        return Object.entries(doctor.availability ?? {})
            .filter(([, dayDetails]) => dayDetails.enabled)
            .map(([day]) => daysOfWeek.indexOf(day));
    }, [doctor.availability]);

    const disabledDays = { dayOfWeek: [0, 1, 2, 3, 4, 5, 6].filter(d => !availableDays.includes(d)) };

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEsc);

        return () => {
            document.body.style.overflow = 'auto';
            window.removeEventListener('keydown', handleEsc);
        };
    }, [onClose]);

    const handleConfirm = async () => {
        if (!selectedDate || !patientName || !patientPhone) {
            setError(t('please_fill_all_required_fields'));
            addNotification('error', t('please_fill_all_required_fields'));
            return;
        }

        setIsLoading(true);
        setError(null);

        const appointmentDateTime = new Date(selectedDate);
        appointmentDateTime.setHours(0, 0, 0, 0);

        const { data, error } = await supabase.rpc('book_appointment', {
            p_doctor_id: doctor.id,
            p_patient_name: patientName,
            p_patient_phone: patientPhone,
            p_patient_email: "noreply@example.com",
            p_appointment_time: appointmentDateTime.toISOString(),
            p_reason_for_visit: reasonForVisit,
        });

        setIsLoading(false);

        if (error) {
            setError(error.message);
            addNotification('error', t('notification_error_message'));
        } else {
            addNotification('success', t('appointment_confirmed_alert_day', { name: doctor.name, date: selectedDate.toLocaleDateString() }));
            onClose();
        }
    }
    
    const modalContent = (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={onClose}>
      <Card className="w-full max-w-3xl p-6 bg-slate-900 border-cyan-400/50 relative" onClick={(e) => e.stopPropagation()}>
        <Button variant="ghost" className="absolute top-2 right-2 !p-2" onClick={onClose}>
          <Icon name="x" className="w-5 h-5" />
        </Button>
        
        <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-white">{t('schedule_with')} {doctor.name}</h2>
            <p className="text-cyan-400">{t(doctor.specialty)}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
                <Input id="patientName" label={t('full_name')} type="text" required value={patientName} onChange={e => setPatientName(e.target.value)} />
                <Input id="patientPhone" label={t('phone_number')} type="tel" value={patientPhone} onChange={e => setPatientPhone(e.target.value)} />
                <Input id="reasonForVisit" label={t('reason_for_visit')} type="text" value={reasonForVisit} onChange={e => setReasonForVisit(e.target.value)} />
            </div>

            <div>
                <h3 className="font-semibold text-slate-200 mb-2">{t('select_a_date')}</h3>
                <DayPicker
                    dir="ltr"
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={[{ before: new Date() }, disabledDays]}
                    className="bg-slate-800/50 p-3 rounded-lg text-white w-full"
                    classNames={{
                        caption: 'flex justify-between items-center',
                        head_cell: 'text-slate-400 font-semibold',
                        day: 'hover:bg-cyan-500/20 rounded-full',
                        day_selected: '!bg-cyan-500 !text-white font-bold',
                        day_disabled: 'text-slate-600 cursor-not-allowed',
                    }}
                />
            </div>
        </div>

        {error && <p className="text-red-400 text-sm text-center mt-4">{error}</p>}

        <div className="mt-6 pt-4 border-t border-slate-700/50">
            <Button variant="primary" className="w-full" onClick={handleConfirm} disabled={!selectedDate || isLoading}>
                {isLoading ? t('loading') : t('confirm_appointment')}
            </Button>
        </div>
      </Card>
    </div>
  );

  return ReactDOM.createPortal(modalContent, document.body);
};