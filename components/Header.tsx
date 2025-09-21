import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { NewIcon as Icon } from './NewIcon';
import { Button } from './Button';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useAuth } from '../AuthContext';
import { supabase } from '../supabaseClient';

interface HeaderProps {
    isLoggedIn: boolean;
}

export const Header = React.memo<HeaderProps>(({ isLoggedIn }) => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavClick = (path: string) => {
    setIsMenuOpen(false);
    navigate(path);
  };

  const navLinks = (
      <>
        <button onClick={() => handleNavClick('/')} className="text-slate-300 hover:text-white transition-colors text-lg font-medium cursor-pointer">{t('home')}</button>
        <button onClick={() => handleNavClick('/search')} className="text-slate-300 hover:text-white transition-colors text-lg font-medium cursor-pointer">{t('search')}</button>
        <a href="#" onClick={() => setIsMenuOpen(false)} className="text-slate-300 hover:text-white transition-colors text-lg font-medium cursor-pointer">{t('help')}</a>
      </>
  );

  const authSectionDesktop = isLoggedIn ? (
    <div className="relative" ref={profileMenuRef}>
        <div onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)} className="w-9 h-9 bg-slate-700 rounded-full flex items-center justify-center cursor-pointer border-2 border-slate-600 hover:border-cyan-400 transition-colors">
            <Icon name="user" className="w-5 h-5 text-slate-300 group-hover:text-cyan-400" />
        </div>
        {isProfileMenuOpen && (
            <div className="absolute top-full end-0 mt-2 w-48 bg-slate-800/80 border border-slate-700 rounded-lg shadow-xl py-1">
                <button onClick={() => handleNavClick('/dashboard')} className="w-full text-start px-4 py-2 text-sm text-slate-300 hover:bg-slate-700/50 flex items-center gap-2">
                    <Icon name="layout-dashboard" className="w-4 h-4" />
                    {t('dashboard')}
                </button>
                <button onClick={handleLogout} className="w-full text-start px-4 py-2 text-sm text-slate-300 hover:bg-slate-700/50 flex items-center gap-2">
                    <Icon name="log-out" className="w-4 h-4" />
                    {t('log_out')}
                </button>
            </div>
        )}
    </div>
  ) : (
    <Button variant="secondary" onClick={() => navigate('/login')} className="!py-1.5 !px-3 !text-sm">{t('login')}</Button>
  );

  const authSectionMobile = isLoggedIn ? (
     <div className="w-full pt-4 flex items-center justify-center gap-3">
        <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center">
            <Icon name="user" className="w-5 h-5 text-slate-300" />
        </div>
        <span className="text-white font-medium">{t('my_account')}</span>
     </div>
  ) : (
    <div className="w-full flex flex-col gap-4">
      <Button variant='primary' className="w-full" onClick={() => handleNavClick('/login')}>{t('login')}</Button>
      <Button variant='secondary' className="w-full" onClick={() => handleNavClick('/signup')}>{t('sign_up')}</Button>
    </div>
  );


  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-slate-900/80 backdrop-blur-sm border-b border-slate-700/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => navigate('/')} className="flex items-center gap-2 cursor-pointer">
            <span className="text-2xl font-bold text-white">{t('docbook')}</span>
          </button>
          <div className="hidden md:flex items-center gap-6">
            {navLinks}
            <LanguageSwitcher />
            {authSectionDesktop}
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="relative z-50">
              <Icon name={isMenuOpen ? "x" : "menu"} className="w-8 h-8 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 inset-x-0 bg-slate-900 z-40 h-screen transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8 flex flex-col h-full justify-center">
          <nav className="flex flex-col items-center justify-center text-center gap-8">
            {navLinks}
          </nav>
          <div className="mt-12 py-6 border-t border-slate-700/50 flex flex-col items-center gap-8">
            <div className="w-full border-b border-slate-700/50 pb-8">
                <LanguageSwitcher mobile />
            </div>
            <div className="w-full mt-8">
                {authSectionMobile}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
});