
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export const DirectionProvider = () => {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.dir = i18n.dir(i18n.language);
  }, [i18n, i18n.language]);

  return null;
};
