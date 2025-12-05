import { ReactNode } from "react";

export type Language = 'EN' | 'GU' | 'HI';

export interface Service {
  id: string;
  iconName: string;
  title: {
    EN: string;
    GU: string;
    HI: string;
  };
  description: {
    EN: string;
    GU: string;
    HI: string;
  };
  category: 'CERTIFICATE' | 'ID' | 'PROPERTY' | 'OTHER';
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: {
    EN: string;
    GU: string;
    HI: string;
  };
  rating: number;
}

export interface Translations {
  [key: string]: {
    EN: string;
    GU: string;
    HI: string;
  };
}

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

export interface Stat {
  id: number;
  value: string;
  label: {
    EN: string;
    GU: string;
    HI: string;
  };
  iconName: string;
}