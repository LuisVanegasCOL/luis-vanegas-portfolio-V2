
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/i18n/translations";

export function useTranslations() {
  const { language } = useLanguage();
  
  const t = (section: keyof typeof translations.en, key: string) => {
    const sectionTranslations = translations[language][section as keyof typeof translations.en];
    return sectionTranslations && sectionTranslations[key as keyof typeof sectionTranslations] 
      ? sectionTranslations[key as keyof typeof sectionTranslations] 
      : key;
  };

  return { t };
}
