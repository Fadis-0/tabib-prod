import React from 'react';
import { useTranslation } from 'react-i18next';
import { FiFacebook, FiTwitter, FiLinkedin } from 'react-icons/fi';

const SocialIcon = ({ href, icon }: { href: string, icon: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
    {icon}
  </a>
);

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-slate-800/50 border-t border-slate-700/50 py-12">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
                
                <span className="text-2xl font-bold text-white">{t('docbook')}</span>
            </div>
            <p className="text-slate-400 text-sm">
              {t('find_the_right_doctor_and_book_with_ease')}
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-200 mb-4">{t('for_patients')}</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">{t('find_a_doctor')}</a></li>
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">{t('book_appointment')}</a></li>
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">{t('patient_reviews')}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-200 mb-4">{t('for_doctors')}</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">{t('join_our_network')}</a></li>
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">{t('provider_login')}</a></li>
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">{t('benefits')}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-200 mb-4">{t('company')}</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">{t('about_us')}</a></li>
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">{t('careers')}</a></li>
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">{t('contact_us')}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-700/50 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">&copy; {new Date().getFullYear()} {t('docbook')}. {t('all_rights_reserved')}</p>
          <div className="flex items-center gap-6 mt-4 sm:mt-0">
            <SocialIcon href="#" icon={<FiFacebook className="w-5 h-5" />} />
            <SocialIcon href="#" icon={<FiTwitter className="w-5 h-5" />} />
            <SocialIcon href="#" icon={<FiLinkedin className="w-5 h-5" />} />
          </div>
        </div>
      </div>
    </footer>
  );
};