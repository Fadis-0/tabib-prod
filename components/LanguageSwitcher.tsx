import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { NewIcon as Icon } from './NewIcon';

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
  { code: 'ar', name: 'العربية' },
];

interface LanguageSwitcherProps {
  mobile?: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ mobile = false }) => {
  const { i18n } = useTranslation();
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (mobile) {
    return (
      <div className="flex items-center justify-center gap-4">
        {LANGUAGES.map((lang) => (
          <button
            type="button"
            key={lang.code}
            onClick={() => changeLanguage(lang.code)}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              i18n.language === lang.code
                ? 'bg-cyan-500 text-white'
                : 'text-slate-300 hover:bg-slate-700'
            }`}>
            {lang.name}
          </button>
        ))}
      </div>
    );
  }

  const iconName = isDropdownOpen ? 'chevron-up' : 'chevron-down';
  console.log('iconName', iconName);

  return (
    <div className="relative" ref={dropdownRef}>
      <button type="button" onClick={() => setDropdownOpen(!isDropdownOpen)} className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors">
        <Icon name="globe" className="w-5 h-5" />
        <span className="hidden md:inline">{LANGUAGES.find(l => l.code === i18n.language)?.name || 'Language'}</span>
        <Icon name={iconName} className="w-4 h-4" />
      </button>
      {isDropdownOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-slate-800 border border-slate-700 rounded-md shadow-lg z-10">
          {LANGUAGES.map((lang) => (
            <button
              type="button"
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={`block w-full text-left px-4 py-2 text-sm ${i18n.language === lang.code ? 'bg-cyan-500 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>
              {lang.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};