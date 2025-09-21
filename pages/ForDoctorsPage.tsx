import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { NewIcon as Icon } from '../components/NewIcon';
import { useAuth } from '../AuthContext';
import { AnimatedSection } from '../components/AnimatedSection';

const ForDoctorsPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleNavigate = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  const features = [
    {
      icon: 'calendar',
      title: t('for_doctors.features.appointments.title'),
      description: t('for_doctors.features.appointments.description'),
    },
    {
      icon: 'user',
      title: t('for_doctors.features.patients.title'),
      description: t('for_doctors.features.patients.description'),
    },
    {
      icon: 'message-circle',
      title: t('for_doctors.features.messaging.title'),
      description: t('for_doctors.features.messaging.description'),
    },
     {
      icon: 'bar-chart-2',
      title: t('for_doctors.features.analytics.title'),
      description: t('for_doctors.features.analytics.description'),
    },
  ];

  return (
    <div className="bg-slate-900 text-white min-h-screen">
      {/* Hero Section */}
      <AnimatedSection animation="animate-fade-in-down">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">{t('for_doctors.hero.title')}</h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">{t('for_doctors.hero.subtitle')}</p>
        </div>
      </AnimatedSection>

      {/* Features Section */}
      <AnimatedSection animation="animate-fade-in-up">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-slate-800/50 p-6 rounded-lg text-center">
                <div className="flex justify-center items-center mb-4">
                  <div className="bg-slate-700 p-3 rounded-full">
                    <Icon name={feature.icon as any} className="w-6 h-6 text-cyan-400" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection animation="animate-fade-in">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('for_doctors.cta.title')}</h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">{t('for_doctors.cta.subtitle')}</p>
          <Button size="lg" onClick={handleNavigate}>
            {user ? t('for_doctors.cta.dashboard_button') : t('for_doctors.cta.join_button')}
            <Icon name="arrow-right" className="w-5 h-5 ms-2" />
          </Button>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default ForDoctorsPage;