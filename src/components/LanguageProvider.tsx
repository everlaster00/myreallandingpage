'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { Language, defaultLanguage, dictionaries } from '@/lib/i18n';
import type { Dictionary } from '@/types';

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, variables?: Record<string, string | number>) => string;
  systemStatus: 'operational' | 'maintenance';
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children, initialStatus = 'operational', initialLanguage = defaultLanguage }: { children: ReactNode, initialStatus?: 'operational' | 'maintenance', initialLanguage?: Language }) {
  const router = useRouter();
  // SSR-Client 간의 Hydration 안정성을 확보하기 위해 서버에서 감지한 언어로 초기화합니다.
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const [systemStatus] = useState<'operational' | 'maintenance'>(initialStatus);

  // 브라우저 마운트 시 불필요한 상태 변경으로 인한 오번역기 작동 방지 및 언어 동기화
  useEffect(() => {
    // 서버에서 결정된 언어(initialLanguage)와 로컬 스토리지를 동기화 (최초 1회)
    const saved = localStorage.getItem('language');
    if (!saved || saved !== initialLanguage) {
      localStorage.setItem('language', initialLanguage);
    }
  }, [initialLanguage]);

  useEffect(() => {
    // 브라우저 자동 번역 오작동 방지를 위해 HTML lang 속성을 상태와 동기화합니다.
    document.documentElement.lang = language;
  }, [language]);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
    // SSR 시 일관성 있는 언어 감지를 위해 쿠키에 정보를 저장합니다.
    document.cookie = `NEXT_LOCALE=${lang}; path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax`;
  };

  const t = (key: string, variables?: Record<string, string | number>): string => {
    const keys = key.split('.');
    let value: Dictionary | string = dictionaries[language];
    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k] as Dictionary | string;
      } else {
        return key;
      }
    }

    if (typeof value !== 'string') return key;

    // 변수 치환 (Interpolation: {{variable}} -> value)
    let processed = value as string;
    if (variables) {
      Object.entries(variables).forEach(([vKey, vValue]) => {
        processed = processed.replace(new RegExp(`{{${vKey}}}`, 'g'), String(vValue));
      });
    }

    return processed;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t, systemStatus }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
