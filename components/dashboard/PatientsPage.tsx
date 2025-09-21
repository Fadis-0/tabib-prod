
import React, { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { PatientProfileModal } from './PatientProfileModal';
import { supabase } from '../../supabaseClient';
import { Patient } from '../../types';
import { ListPageLayout } from './ListPageLayout';
import { ListItem } from './ListItem';
import { ListItemSkeleton } from './ListItemSkeleton';
import { NewIcon as Icon } from '../NewIcon';

export const PatientsPage: React.FC = () => {
    const { t } = useTranslation();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
    const [patients, setPatients] = useState<Patient[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPatients = async () => {
            setLoading(true);
            const { data, error } = await supabase
                .from('patients')
                .select('*');

            if (error) {
                console.error('Error fetching patients:', error);
            } else {
                const formattedPatients = data.map((patient: any) => ({
                    id: patient.id,
                    name: patient.name,
                    email: patient.email,
                    phone: patient.phone_number,
                    lastVisit: 'N/A', // This would need to be calculated
                    emergencyContact: { name: 'N/A', relation: 'N/A', phone: 'N/A' },
                    appointmentHistory: [],
                }));
                setPatients(formattedPatients);
            }
            setLoading(false);
        };

        fetchPatients();
    }, []);

    const filteredPatients = useMemo(() => {
        return patients.filter(patient =>
            patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            patient.phone.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery, patients]);

    return (
        <>
            <ListPageLayout
                title={t('patients')}
                subtitle={t('view_and_manage_your_patient_records')}
                searchQuery={searchQuery}
                onSearchQueryChange={setSearchQuery}
                searchPlaceholder={t('search_by_patient_name_or_email')}
                isLoading={loading}
                hasData={filteredPatients.length > 0}
                skeleton={<>
                    <ListItemSkeleton />
                    <ListItemSkeleton />
                    <ListItemSkeleton />
                </>}
            >
                {filteredPatients.map(patient => (
                    <ListItem
                        key={patient.id}
                        onClick={() => setSelectedPatient(patient)}
                        avatar={<div className="w-12 h-12 rounded-full border-2 border-slate-600 flex items-center justify-center bg-slate-700'">
                        <Icon name="user" className="w-6 h-6 text-slate-400" />
                        </div>}
                        title={patient.name}
                        subtitle={patient.email}
                        details={<>
                            <div className="flex items-center gap-2 text-slate-300">
                                <Icon name="phone" className="w-4 h-4" />
                                <span>{patient.phone}</span>
                            </div>
                        </>}
                    />
                ))}
            </ListPageLayout>

            {selectedPatient && (
                <PatientProfileModal 
                    patient={selectedPatient}
                    onClose={() => setSelectedPatient(null)}
                />
            )}
        </>
    );
};
