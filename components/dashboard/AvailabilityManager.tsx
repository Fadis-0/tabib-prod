import React from 'react';
import { useTranslation } from 'react-i18next';
import { NewIcon as Icon } from '../NewIcon';
import { Button } from '../Button';
import { Availability } from '../../types';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

interface AvailabilityManagerProps {
    availability: Availability;
    onChange: (availability: Availability) => void;
}

export const AvailabilityManager: React.FC<AvailabilityManagerProps> = ({ availability, onChange }) => {
    const { t } = useTranslation();

    const handleDayToggle = (day: string) => {
        const newAvailability = JSON.parse(JSON.stringify(availability));
        
        if (!newAvailability[day]) {
            newAvailability[day] = { enabled: true, slots: [{ start: '09:00', end: '17:00' }] };
        } else {
            newAvailability[day].enabled = !newAvailability[day].enabled;
            
            if (newAvailability[day].enabled && newAvailability[day].slots.length === 0) {
                newAvailability[day].slots.push({ start: '09:00', end: '17:00' });
            }
            if (!newAvailability[day].enabled) {
                newAvailability[day].slots = [];
            }
        }
        onChange(newAvailability);
    };

    const handleSlotChange = (day: string, index: number, field: 'start' | 'end', value: string) => {
        const newAvailability = JSON.parse(JSON.stringify(availability));
        newAvailability[day].slots[index][field] = value;
        onChange(newAvailability);
    };

    const addSlot = (day: string) => {
        const newAvailability = JSON.parse(JSON.stringify(availability));
        if (!newAvailability[day]) {
            newAvailability[day] = { enabled: true, slots: [] };
        }
        newAvailability[day].slots.push({ start: '09:00', end: '17:00' });
        onChange(newAvailability);
    };

    const removeSlot = (day: string, index: number) => {
        const newAvailability = JSON.parse(JSON.stringify(availability));
        newAvailability[day].slots.splice(index, 1);
        onChange(newAvailability);
    };

    return (
        <div className="space-y-4">
            {days.map(day => (
                <div key={day} className="p-4 rounded-lg bg-slate-800/50 border border-slate-700/50">
                    <div className="flex items-center justify-between">
                        <h4 className="font-bold text-white">{t(day)}</h4>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                                type="checkbox" 
                                checked={availability[day]?.enabled || false}
                                onChange={() => handleDayToggle(day)}
                                className="sr-only peer" 
                            />
                            <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                        </label>
                    </div>
                    {availability[day]?.enabled && (
                        <div className="mt-4 space-y-3">
                            {availability[day].slots.map((slot, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <input 
                                        type="time" 
                                        value={slot.start}
                                        onChange={(e) => handleSlotChange(day, index, 'start', e.target.value)}
                                        className="w-full bg-slate-700/50 border border-slate-600/50 rounded-md p-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                    />
                                    <span className="text-slate-400">-</span>
                                    <input 
                                        type="time" 
                                        value={slot.end}
                                        onChange={(e) => handleSlotChange(day, index, 'end', e.target.value)}
                                        className="w-full bg-slate-700/50 border border-slate-600/50 rounded-md p-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                    />
                                    <Button variant="ghost" size="icon" onClick={() => removeSlot(day, index)}>
                                        <Icon name="trash-2" className="w-4 h-4 text-red-400" />
                                    </Button>
                                </div>
                            ))}
                            {availability[day].slots.length < 3 &&
                                <Button variant="secondary" size="sm" onClick={() => addSlot(day)} className="!mt-3">
                                    <Icon name="plus" className="w-4 h-4 mr-2" />
                                    {t('add_time_slot')}
                                </Button>
                            }
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};
