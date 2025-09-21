import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Card } from '../Card';
import { Input } from '../Input';
import { Button } from '../Button';
import { LanguageSwitcher } from '../LanguageSwitcher';
import { Doctor, Availability } from '../../types';
import { useAuth } from '../../AuthContext';
import { useNotification } from '../../NotificationProvider';
import { supabase } from '../../supabaseClient';
import { WILAYAS } from '../../constants';
import { NewIcon as Icon } from '../NewIcon';
import { AvailabilityManager } from './AvailabilityManager';
import { useSupabase } from '../../useSupabase';

interface SettingsPageProps {
    doctor: Doctor;
}

interface Specialty {
    id: string;
    name: string;
}

const SettingsCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <Card className="p-6">
        <h2 className="text-xl font-bold text-white border-b border-slate-700/50 pb-3 mb-6">{title}</h2>
        {children}
    </Card>
);

const initialAvailability = {
    Sunday: { enabled: false, slots: [] },
    Monday: { enabled: true, slots: [{ start: '09:00', end: '17:00' }] },
    Tuesday: { enabled: true, slots: [{ start: '09:00', end: '17:00' }] },
    Wednesday: { enabled: true, slots: [{ start: '09:00', end: '17:00' }] },
    Thursday: { enabled: true, slots: [{ start: '09:00', end: '17:00' }] },
    Friday: { enabled: true, slots: [{ start: '09:00', end: '17:00' }] },
    Saturday: { enabled: false, slots: [] },
};

export const SettingsPage: React.FC<SettingsPageProps> = ({ doctor }) => {
    const { t } = useTranslation();
    const { user, updateDoctor } = useAuth();
    const { addNotification } = useNotification();
    const [name, setName] = useState(doctor.name);
    const [specialty, setSpecialty] = useState(doctor.specialty?.id);
    const [bio, setBio] = useState(doctor.bio ?? '');
    const [wilaya, setWilaya] = useState(doctor.wilaya);
    const [specialties, setSpecialties] = useState<Specialty[]>([]);
    const [isSaving, setIsSaving] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [availability, setAvailability] = useState<Availability>(initialAvailability);
    const { uploadFile } = useSupabase();
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(doctor.image_url);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (doctor?.availability) {
            let parsedAvailability = initialAvailability;
            try {
                if (typeof doctor.availability === 'string') {
                    parsedAvailability = JSON.parse(doctor.availability);
                } else if (Array.isArray(doctor.availability) && doctor.availability.length > 0 && typeof doctor.availability[0] === 'string') {
                    parsedAvailability = JSON.parse(doctor.availability[0]);
                } else if (typeof doctor.availability === 'object') {
                    parsedAvailability = doctor.availability;
                }
            } catch (error) {
                console.error('Error parsing availability:', error);
            }
            setAvailability(parsedAvailability);
        }
    }, [doctor]);

    useEffect(() => {
        const fetchSpecialties = async () => {
            const { data, error } = await supabase.from('specialties').select('id, name');
            if (error) {
                console.error('Error fetching specialties:', error);
            } else {
                setSpecialties(data);
            }
        };
        fetchSpecialties();
    }, []);

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setAvatarFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleButtonClick = () => {
        fileInputRef.current?.click();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            let imageUrl = doctor.image_url;
            if (avatarFile) {
                setIsUploading(true);
                const data = await uploadFile(avatarFile);
                if (data) {
                    const { data: publicUrlData, error: urlError } = await supabase.storage
                        .from('avatars')
                        .getPublicUrl(data.path);

                    if (urlError) {
                        throw urlError;
                    }
                    imageUrl = publicUrlData.publicUrl;
                }
                setIsUploading(false);
            }

            const availabilityToSave = [JSON.stringify(availability)];
            await updateDoctor({ name, specialty_id: specialty, bio, wilaya, availability: availabilityToSave as any, image_url: imageUrl });
            addNotification('success', t('notification_success_message'));
        } catch (error) {
            addNotification('error', t('notification_error_message'));
        }
        setIsSaving(false);
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-2">{t('settings')}</h1>
            <p className="text-slate-400 mb-8">{t('manage_your_account_and_profile_settings')}</p>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <SettingsCard title={t('personal_information')}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input id="fullName" label={t('full_name')} type="text" value={name} onChange={e => setName(e.target.value)} />
                                <Input id="email" label={t('email_address')} type="email" value={user?.email} disabled />
                            </div>
                        </SettingsCard>
                        <SettingsCard title={t('profile_settings')}>
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="specialty" className="block text-sm font-medium text-slate-300 mb-2">{t('specialty')}</label>
                                    <select 
                                        id="specialty"
                                        required
                                        value={specialty}
                                        onChange={e => setSpecialty(e.target.value)}
                                        className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300">
                                        <option value="">{t('select_your_specialty')}</option>
                                        {specialties.map(s => <option key={s.id} value={s.id}>{t(s.name)}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="wilaya" className="block text-sm font-medium text-slate-300 mb-2">{t('wilaya')}</label>
                                    <select 
                                        id="wilaya"
                                        required
                                        value={wilaya}
                                        onChange={e => setWilaya(e.target.value)}
                                        className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300">
                                        <option value="">{t('select_your_wilaya')}</option>
                                        {WILAYAS.map(w => <option key={w} value={w}>{t(w)}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="bio" className="block text-sm font-medium text-slate-300 mb-2">{t('profile_biography')}</label>
                                    <textarea id="bio" rows={5} className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg p-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300" value={bio} onChange={e => setBio(e.target.value)}></textarea>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">{t('profile_photo')}</label>
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center relative">
                                            {avatarPreview ? (
                                                <img src={avatarPreview} alt={doctor.name} className="w-full h-full rounded-full object-cover" />
                                            ) : (
                                                <Icon name="user" className="w-8 h-8 text-slate-400" />
                                            )}
                                            {isUploading && (
                                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-full">
                                                    <Icon name="loader" className="w-6 h-6 text-white animate-spin" />
                                                </div>
                                            )}
                                        </div>
                                        <input type="file" id="avatar-upload" ref={fileInputRef} className="hidden" onChange={handleAvatarChange} accept="image/*" />
                                        <Button type="button" variant="secondary" onClick={handleButtonClick}>{t('change_photo')}</Button>
                                    </div>
                                </div>
                            </div>
                        </SettingsCard>
                    </div>

                    <div className="lg:col-span-1 space-y-6">
                        <SettingsCard title={t('availability')}>
                            <AvailabilityManager availability={availability} onChange={setAvailability} />
                        </SettingsCard>
                        <SettingsCard title={t('language')}>
                            <LanguageSwitcher />
                        </SettingsCard>
                    </div>
                </div>
                
                <div className="mt-8 flex justify-end items-center gap-4">
                    <Button type="submit" variant="primary" className="!px-6 !py-2.5" disabled={isSaving || isUploading}>
                        {isSaving ? (
                            <><Icon name="loader" className="w-5 h-5 animate-spin mr-2" /> {t('saving')}</>
                        ) : t('save_changes')}
                    </Button>
                </div>
            </form>
        </div>
    );
};