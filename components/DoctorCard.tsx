
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Doctor } from '../types';
import { Card } from './Card';
import { StarRating } from './StarRating';
import { NewIcon as Icon } from './NewIcon';
import { Button } from './Button';

interface DoctorCardProps {
  doctor: Doctor;
  onSelect: (doctor: Doctor) => void;
}

export const DoctorCard = React.memo<DoctorCardProps>(({ doctor, onSelect }) => {
  const { t } = useTranslation();
  return (
    <Card className="p-4 hover:border-cyan-400/50 hover:shadow-cyan-500/10 cursor-pointer" onClick={() => onSelect(doctor)}>
      <div className="flex gap-4">
        <div className="w-24 h-24 rounded-full border-4 border-slate-600 bg-slate-700 flex-shrink-0 flex items-center justify-center">
            {doctor.image_url ? (
                <img src={doctor.image_url} alt={doctor.name} className="w-full h-full rounded-full object-cover" />
            ) : (
                <Icon name="user" className="w-12 h-12 text-slate-400" />
            )}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-white">{doctor.name}</h3>
          <p className="text-cyan-400 font-medium">{t(doctor.specialty)}</p>
          <div className="flex items-center gap-2 mt-1">
            <StarRating rating={doctor.rating ?? 0} />
            <span className="text-sm text-slate-400">({t('reviews', { count: doctor.reviews ?? 0 })})</span>
          </div>
          <div className="flex items-center gap-2 mt-2 text-slate-400 text-sm">
            <Icon name="map-pin" className="w-4 h-4" />
            <span>{doctor.location.address.split(',')[1]}</span>
            <span className="text-slate-500 mx-1">•</span>
            <span>{t(doctor.wilaya)}</span>
          </div>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-slate-700/50 flex justify-between items-center">
        <div className="text-sm text-slate-300">
            <span className="font-semibold">{t('next_available')}</span>
            <span className="text-white">{t('tomorrow')}</span>
        </div>
        <Button variant="primary" className="px-3 py-1.5 text-sm" onClick={(e) => { e.stopPropagation(); onSelect(doctor);}}>
          {t('view_profile')}
        </Button>
      </div>
    </Card>
  );
});
