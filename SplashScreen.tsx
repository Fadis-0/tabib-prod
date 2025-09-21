import React from 'react';
import { useTranslation } from 'react-i18next';

export const SplashScreen = () => {
  const { t } = useTranslation();
  return (
    <div className="fixed inset-0 bg-slate-900 flex items-center justify-center z-[100]">
      <div className="flex items-center gap-3 animate-pulse">
        <span className="text-4xl font-bold text-white">{t('docbook')}</span>
      </div>
    </div>
  );
};