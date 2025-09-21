import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { GENDERS, AVAILABILITY_DAYS, WILAYAS } from '../constants';
import { supabase } from '../supabaseClient';
import { Doctor } from '../types';
import { NewIcon as Icon } from '../components/NewIcon';
import { DoctorCard } from '../components/DoctorCard';
import { DoctorProfile } from '../components/DoctorProfile';
import { AppointmentModal } from '../components/AppointmentModal';
import { Button } from '../components/Button';
import { MapView } from '../components/MapView';
import { Card } from '../components/Card';
import { DoctorCardSkeleton } from '../components/DoctorCardSkeleton';
import { useLoader } from '../LoaderProvider';

type ViewMode = 'list' | 'map';

interface DoctorSearchPageProps {
    initialFilters?: Partial<Record<keyof AppFilters, any>>;
    initialSearchQuery?: string;
}

interface AppFilters {
    specialty: string;
    gender: string;
    availability: string[];
    wilaya: string;
}

const defaultFilters: AppFilters = {
    specialty: '',
    gender: '',
    availability: [],
    wilaya: '',
}

interface Specialty {
    id: string;
    name: string;
}

export const DoctorSearchPage: React.FC<DoctorSearchPageProps> = ({ initialFilters = {}, initialSearchQuery = '' }) => {
  const { t } = useTranslation();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [activeFilters, setActiveFilters] = useState<AppFilters>({ ...defaultFilters, ...initialFilters });
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [loading, setLoading] = useState(true);
  const { withLoading } = useLoader();

  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true);
      const { data: doctorsData, error: doctorsError } = await supabase.from('doctors').select('*, specialty:specialties(name)');
      if (doctorsError) {
        console.error('Error fetching doctors:', doctorsError);
      } else if (doctorsData) {
        const formattedData: Doctor[] = doctorsData.map((d: any) => {
          let availability: any = {};
          try {
            if (d.availability && Array.isArray(d.availability) && d.availability.length > 0) {
              availability = JSON.parse(d.availability[0]);
            } else if (typeof d.availability === 'string') {
              availability = JSON.parse(d.availability);
            } else if (typeof d.availability === 'object') {
                availability = d.availability;
            }
          } catch (error) {
            console.error('Error parsing availability for doctor ' + d.id, error);
          }

          return {
            id: d.id,
            name: d.name ?? '',
            specialty: d.specialty ? d.specialty.name : '',
            rating: d.rating ?? 0,
            reviews: d.reviews ?? 0,
            gender: d.gender ?? 'Male',
            availability: availability,
            insurances: d.insurances ?? [],
            location: {
              address: d.address ?? '',
              lat: d.lat ?? 0,
              lng: d.lng ?? 0,
            },
            bio: d.bio ?? '',
            image_url: d.image_url ?? '',
            wilaya: d.wilaya ?? '',
          }
        });
        setDoctors(formattedData);
      }

      const { data: specialtiesData, error: specialtiesError } = await supabase.from('specialties').select('id, name');
      if (specialtiesError) {
        console.error('Error fetching specialties:', specialtiesError);
      } else {
        setSpecialties(specialtiesData);
      }

      setLoading(false);
    };

    fetchInitialData();
  }, []);

  const filteredDoctors = useMemo(() => {
    return doctors.filter(doctor => {
      const nameOrSpecialtyMatch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) || t(doctor.specialty).toLowerCase().includes(searchQuery.toLowerCase());
      const specialtyMatch = activeFilters.specialty ? doctor.specialty === activeFilters.specialty : true;
      const genderMatch = activeFilters.gender ? doctor.gender === activeFilters.gender : true;
      const availabilityMatch = activeFilters.availability.length > 0
        ? activeFilters.availability.some(day => (doctor.availability ?? []).includes(day))
        : true;
      const wilayaMatch = activeFilters.wilaya ? doctor.wilaya === activeFilters.wilaya : true;

      return nameOrSpecialtyMatch && specialtyMatch && genderMatch && availabilityMatch && wilayaMatch;
    });
  }, [doctors, searchQuery, activeFilters, t]);

  const handleFilterChange = <T extends keyof AppFilters>(filterType: T, value: AppFilters[T]) => {
      setActiveFilters(prev => ({ ...prev, [filterType]: value }));
  };
  
  const handleMultiSelectFilter = (filterType: 'availability', value: string) => {
    const currentValues = activeFilters[filterType].slice();
    const valueIndex = currentValues.indexOf(value);
    if(valueIndex > -1){
        currentValues.splice(valueIndex, 1);
    } else {
        currentValues.push(value);
    }
    handleFilterChange(filterType, currentValues);
  }

  const handleSelectDoctor = useCallback((doctor: Doctor) => {
    withLoading(new Promise(resolve => {
        setSelectedDoctor(doctor);
        resolve(undefined);
    }));
  }, [withLoading]);

  const handleBackToSearch = () => {
    setSelectedDoctor(null);
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const clearFilters = () => {
    setActiveFilters(defaultFilters);
    setSearchQuery('');
  };
  
  const activeFilterCount = Object.values(activeFilters).reduce((count, value) => {
    if (Array.isArray(value)) return count + value.length;
    if (value) return count + 1;
    return count;
  }, 0) + (searchQuery ? 1 : 0);


  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1">
          <Card className="p-4 sticky top-24">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-white">{t('filters')}</h2>
                 {activeFilterCount > 0 && <button onClick={clearFilters} className="text-sm text-cyan-400 hover:text-cyan-300">{t('clear_all')}</button>}
            </div>

            {/* Specialty */}
            <div className="mb-4">
              <label className="font-semibold text-slate-300 block mb-2">{t('specialty')}</label>
              <select 
                  value={activeFilters.specialty}
                  onChange={e => handleFilterChange('specialty', e.target.value)}
                  className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg p-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500">
                <option value="">{t('all_specialties')}</option>
                {specialties.map(s => <option key={s.id} value={s.name}>{t(s.name)}</option>)}
              </select>
            </div>

            {/* Wilaya */}
            <div className="mb-4">
              <label className="font-semibold text-slate-300 block mb-2">{t('wilaya')}</label>
              <select 
                  value={activeFilters.wilaya}
                  onChange={e => handleFilterChange('wilaya', e.target.value)}
                  className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg p-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500">
                <option value="">{t('all_wilayas')}</option>
                {WILAYAS.map(w => <option key={w} value={w}>{t(w)}</option>)}
              </select>
            </div>

            {/* Gender */}
            <div className="mb-4">
                <h3 className="font-semibold text-slate-300 block mb-2">{t('gender')}</h3>
                <div className="space-y-2">
                    {GENDERS.map(g => (
                        <label key={g} className="flex items-center gap-2 text-slate-300 cursor-pointer">
                            <input 
                                type="checkbox" 
                                name="gender" 
                                value={g} 
                                checked={activeFilters.gender === g} 
                                onChange={() => handleFilterChange('gender', activeFilters.gender === g ? '' : g)} 
                                className="form-checkbox bg-slate-700 border-slate-600 text-cyan-500 focus:ring-cyan-500"
                            />
                            {t(g)}
                        </label>
                    ))}
                </div>
            </div>
            
            {/* Other filters can be added here */}

          </Card>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {selectedDoctor ? (
            <DoctorProfile doctor={selectedDoctor} onBack={handleBackToSearch} onSchedule={handleOpenModal} />
          ) : (
            <>
              {/* Search and View Toggle */}
              <Card className="p-2 mb-6 flex items-center justify-between">
                  <div className="relative flex-grow">
                      <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                          type="text"
                          placeholder={t('search_by_doctors_name_or_specialty')}
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full bg-transparent pl-10 pr-4 py-2 text-white placeholder-slate-400 focus:outline-none"
                      />
                  </div>
                  <div className="flex items-center gap-1 bg-slate-800/50 p-1 rounded-lg">
                      <Button variant={viewMode === 'list' ? 'secondary' : 'ghost'} className="!p-2" onClick={() => setViewMode('list')}>
                          <Icon name="list" className="w-5 h-5"/>
                      </Button>
                      <Button variant={viewMode === 'map' ? 'secondary' : 'ghost'} className="!p-2" onClick={() => setViewMode('map')}>
                          <Icon name="map-pin" className="w-5 h-5"/>
                      </Button>
                  </div>
              </Card>

              <p className="mb-4 text-slate-400">{t('doctors_found', { count: filteredDoctors.length })}</p>

              {viewMode === 'list' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {loading ? (
                      <>
                          <DoctorCardSkeleton />
                          <DoctorCardSkeleton />
                          <DoctorCardSkeleton />
                          <DoctorCardSkeleton />
                      </>
                  ) : (
                      filteredDoctors.map(doctor => (
                          <DoctorCard key={doctor.id} doctor={doctor} onSelect={handleSelectDoctor} />
                      ))
                  )}
                </div>
              ) : (
                <MapView doctors={filteredDoctors} onSelectDoctor={handleSelectDoctor}/>
              )}
            </>
          )}
        </div>
      </div>

      {isModalOpen && selectedDoctor && (
        <AppointmentModal doctor={selectedDoctor} onClose={handleCloseModal} />
      )}
    </div>
  );
};