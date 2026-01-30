'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from './LanguageProvider';
import { cn } from '@/lib/utils';

const Footer = () => {
  const { t, systemStatus } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <footer className="w-full py-12 px-6 border-t border-white/[0.05] bg-black/50 relative z-30 pointer-events-auto">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">

          {/* 1. 브랜드 섹션 (컴팩트 가로 배치) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-5">
              <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl overflow-hidden border border-white/10 bg-[#111] shadow-2xl shrink-0 group">
                <img
                  src="/assets/white-logo.png"
                  alt="Nuance Visual"
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500 mix-blend-screen"
                />
              </div>
              <div className="flex flex-col">
                <h3 className="text-lg md:text-xl font-bold tracking-tighter text-white/90">
                  Nuance Visual
                </h3>
                <span className="text-[10px] tracking-[0.4em] font-medium text-blue-400/70 uppercase">
                  Creative Studio
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed max-w-sm">
              <span className="text-white/50 font-medium">{t('footer.slogan')}</span>
              <span className="block mt-1.5 text-white/50 italic text-xs font-light">
                {t('footer.subSlogan')}
              </span>
            </p>
          </div>

          {/* 2. 링크 섹션 */}
          <div className="lg:col-span-7 grid grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">{t('footer.explore')}</h4>
              <nav className="flex flex-col space-y-2">
                <a href="https://nuancevisual.com/projects" target="_blank" rel="noopener noreferrer" className="text-left text-sm text-gray-500 hover:text-white transition-colors cursor-pointer">{t('footer.work')}</a>
                <a href="https://nuancevisual.com/dev-log" target="_blank" rel="noopener noreferrer" className="text-left text-sm text-gray-500 hover:text-white transition-colors cursor-pointer">{t('footer.devLog')}</a>
              </nav>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">{t('footer.legal')}</h4>
              <nav className="flex flex-col space-y-2">
                <a href="https://nuancevisual.com/legal/tos" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-white transition-colors">{t('footer.tos')}</a>
                <a href="https://nuancevisual.com/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-white transition-colors">{t('footer.privacy')}</a>
              </nav>
            </div>

            <div className="col-span-2 lg:col-span-1 space-y-4 lg:text-right">
              <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">{t('footer.connect')}</h4>
              <div className="flex flex-col space-y-1">
                <a href={`mailto:${t('footer.email')}`} className="text-sm font-medium text-blue-400/90 hover:text-blue-300 transition-colors">
                  {t('footer.email')}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 하단 바 (Copyright & Status) */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/[0.08]">
          <div className="flex items-center gap-3">
            <p className="text-[10px] tracking-[0.1em] text-white/50 uppercase font-medium">
              {t('footer.copyright')}
            </p>
          </div>

          <div className="mt-4 md:mt-0 flex items-center gap-6">
            {mounted && (
              <div className={cn(
                "flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold",
                systemStatus === 'operational' ? "text-green-500/80" : "text-yellow-500/80"
              )}>
                <span className={cn(
                  "w-1 h-1 rounded-full animate-pulse",
                  systemStatus === 'operational' ? "bg-green-500" : "bg-yellow-500"
                )} />
                {systemStatus === 'operational' ? t('footer.secure') : t('footer.maintenance')}
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;