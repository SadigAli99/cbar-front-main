export type LanguageType = 'az' | 'en';

export interface LanguageContextType {
  selectedLanguage: LanguageType;
  setLanguage: (lang: LanguageType) => void;
}
