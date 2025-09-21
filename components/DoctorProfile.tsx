
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Doctor } from '../types';
import { Card } from './Card';
import { Button } from './Button';
import { NewIcon as Icon } from './NewIcon';
import { StarRating } from './StarRating';

interface DoctorProfileProps {
  doctor: Doctor;
  onBack: () => void;
  onSchedule: () => void;
}

export const DoctorProfile: React.FC<DoctorProfileProps> = ({ doctor, onBack, onSchedule }) => {
  const { t } = useTranslation();

  return (
    <div>
        <Button variant="ghost" onClick={onBack} className="mb-4">
            <Icon name="arrow-left" className="w-5 h-5 transform rtl:scale-x-[-1]"/>
            {t('back_to_search')}
        </Button>

        <Card className="p-6">
            <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-shrink-0 text-center">
                    <div className="w-40 h-40 rounded-full border-4 border-slate-600 bg-slate-700 flex items-center justify-center mx-auto">
                        {doctor.image_url ? (
                            <img src={doctor.image_url} alt={doctor.name} className="w-full h-full rounded-full object-cover" />
                        ) : (
                            <Icon name="user" className="w-24 h-24 text-slate-400" />
                        )}
                    </div>
                    <h2 className="text-2xl font-bold text-white mt-4">{doctor.name}</h2>
                    <p className="text-cyan-400 text-lg">{t(doctor.specialty)}</p>
                    <div className="flex justify-center items-center gap-2 mt-2">
                        <StarRating rating={doctor.rating ?? 0} />
                        <span className="text-sm text-slate-400">({t('reviews', { count: doctor.reviews ?? 0 })})</span>
                    </div>
                     <Button variant="primary" className="w-full mt-6" onClick={onSchedule}>
                        <Icon name="calendar" className="w-5 h-5"/>
                        {t('schedule_appointment')}
                    </Button>
                </div>
                <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white border-b border-slate-700 pb-2 mb-4">{t('about')}</h3>
                    <p className="text-slate-300 leading-relaxed">{doctor.bio ?? ''}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-1 gap-6 mt-6">
                        <Card className="p-4 !bg-slate-800/40">
                             <h4 className="font-semibold text-slate-200 mb-2 flex items-center gap-2"><Icon name="clock" className="w-5 h-5 text-cyan-400" /> {t('availability')}</h4>
                            <div className="space-y-2">
                                {Object.entries(doctor.availability ?? {})
                                    .filter(([, dayDetails]) => dayDetails.enabled)
                                    .map(([day, dayDetails]) => (
                                        <div key={day} className="flex items-center justify-between p-2 bg-slate-700/50 rounded-md">
                                            <span className="font-semibold text-slate-300">{t(day)}</span>
                                            <div className="flex gap-2">
                                                {dayDetails.slots.map((slot, index) => (
                                                    <span key={index} className="text-sm text-slate-400 bg-slate-800 px-2 py-1 rounded">
                                                        {slot.start} - {slot.end}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </Card>
                    </div>

                    <div className="mt-6">
                        <Card className="p-4 !bg-slate-800/40">
                             <h4 className="font-semibold text-slate-200 mb-2 flex items-center gap-2"><Icon name="map-pin" className="w-5 h-5 text-cyan-400" /> {t('location')}</h4>
                             <p className="text-slate-300">{doctor.location.address}</p>
                             <div className="h-32 mt-2 rounded-lg bg-slate-700/50">
                                {/* Placeholder for a map snippet */}
                             </div>
                        </Card>
                    </div>

                    <div className="mt-6">
                        <Card className="p-4 !bg-slate-800/40">
                            <h4 className="font-semibold text-slate-200 mb-2 flex items-center gap-2">
                                <Icon name="star" className="w-5 h-5 text-cyan-400" /> {t('reviews')}
                            </h4>
                            {/* Add review content here */}
                        </Card>
                    </div>
                </div>
            </div>
        </Card>
    </div>
  );
};
