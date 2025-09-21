import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { NewIcon as Icon } from '../components/NewIcon';
import { Footer } from '../components/Footer';
import { HeroSearch } from '../components/HeroSearch';
import { AnimatedSection } from '../components/AnimatedSection';
import { supabase } from '../supabaseClient';

interface Specialty {
    id: string;
    name: string;
}

const FeatureCard = ({ icon, title, children }: {icon: React.ComponentProps<typeof Icon>['name'], title: string, children: React.ReactNode}) => (
    <Card className="p-6 text-center hover:border-cyan-400/50 hover:shadow-cyan-500/10">
        <div className="inline-block p-3 bg-slate-800/50 rounded-full mb-4 border border-slate-700">
            <Icon name={icon} className="w-8 h-8 text-cyan-400" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-slate-400">{children}</p>
    </Card>
);

export const HomePage: React.FC = () => {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === 'rtl';
    const [specialties, setSpecialties] = useState<Specialty[]>([]);
    const navigate = useNavigate();

    const handleGoToSearch = (params: { query?: string, filters?: any } = {}) => {
        navigate(`/search?query=${params.query || ''}&filters=${JSON.stringify(params.filters || {})}`);
    };

    useEffect(() => {
        const fetchSpecialties = async () => {
            const { data, error } = await supabase.from('specialties').select('id, name');
            if (error) {
                console.error('Error fetching specialties:', error);
            } else {
                setSpecialties(data.slice(0, 6));
            }
        };
        fetchSpecialties();
    }, []);

    return (
        <div>
            {/* Hero Section */}
            <section className="bgdot pt-32 pb-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-800/50 opacity-50"></div>
                 <div className="absolute -top-1/2 -left-1/4 w-full h-full bg-cyan-500/10 rounded-full -z-10"></div>
                 <div className="absolute -bottom-1/2 -right-1/4 w-3/4 h-3/4 bg-indigo-500/10 rounded-full -z-10"></div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <h1 className={`text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight ${isRtl ? 'font-tajawal-rtl' : ''}`}>
                        {t('find_the_right_doctor')} <br/> <span className="text-cyan-400">{t('book_with_ease')}</span>
                    </h1>
                    <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-300">
                        {t('your_health_journey_simplified')}
                    </p>
                    <div className="mt-10 max-w-3xl mx-auto">
                       <HeroSearch onSearch={handleGoToSearch} />
                    </div>
                    <div className="mt-12 text-center">
                        <p className="text-sm text-slate-400 mb-4 font-semibold">{t('join_thousands_of_patients_and_providers')}</p>
                        <div className="flex justify-center items-center gap-8 opacity-60">
                            <span className="text-2xl font-bold text-white">{t('health_co')}</span>
                            <span className="text-2xl font-bold text-white">{t('well_care')}</span>
                            <span className="text-2xl font-bold text-white">{t('med_trak')}</span>
                            <span className="text-2xl font-bold text-white">{t('vitalis')}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <AnimatedSection className="py-20">
                 <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                         <h2 className={`text-4xl font-bold text-white ${isRtl ? 'font-tajawal-rtl' : ''}`}>{t('care_in_three_simple_steps')}</h2>
                         <p className="mt-4 text-slate-400 max-w-xl mx-auto">
                        {t('getting_the_medical_attention_you_need')}
                    </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard icon="search" title={t('step_1_search_discover')}>
                            {t('browse_our_extensive_network_of_specialists')}
                        </FeatureCard>
                        <FeatureCard icon="user" title={t('step_2_view_connect')}>
                            {t('explore_detailed_doctor_profiles')}
                        </FeatureCard>
                        <FeatureCard icon="calendar" title={t('step_3_book_confirm')}>
                            {t('select_a_time_that_works_for_you')}
                        </FeatureCard>
                    </div>
                 </div>
            </AnimatedSection>

            {/* Features Section */}
            <AnimatedSection className="py-20 bg-slate-900/30">
                 <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                         <h2 className={`text-4xl font-bold text-white ${isRtl ? 'font-tajawal-rtl' : ''}`}> {t('why_choose_tabibi')}</h2>
                         <p className="mt-4 text-slate-400 max-w-xl mx-auto">{t('we_are_committed_to_providing_a_seamless')}</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                       <FeatureCard icon="award" title={t('top_specialists')}>{t('access_a_curated_network_of_board_certified')}</FeatureCard>
                       <FeatureCard icon="shield" title={t('verified_reviews')}>{t('make_informed_decisions_with_authentic_feedback')}</FeatureCard>
                       <FeatureCard icon="clock" title={t('easy_scheduling')}>{t('book_appointments_24/7')}</FeatureCard>
                       <FeatureCard icon="check" title={t('insurance_coverage')}>{t('easily_find_doctors_who_accept_your_insurance')}</FeatureCard>
                    </div>
                 </div>
            </AnimatedSection>
            
            {/* Browse by Specialty Section */}
            <AnimatedSection className="py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className={`text-4xl font-bold text-white ${isRtl ? 'font-tajawal-rtl' : ''}`}> {t('browse_by_specialty')}</h2>
                        <p className="mt-4 text-slate-400 max-w-xl mx-auto">{t('find_the_expert_care_you_need')}</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {specialties.map(spec => (
                            <button key={spec.id} onClick={() => handleGoToSearch({ filters: { specialty: spec.name } })} className="p-4 bg-slate-800/40 rounded-lg text-center text-white font-semibold hover:bg-cyan-500/20 hover:text-cyan-300 transition-all duration-300 border border-slate-700/50">
                                {t(spec.name)}
                            </button>
                        ))}
                    </div>
                </div>
            </AnimatedSection>
            
            <Footer />
        </div>
    );
};