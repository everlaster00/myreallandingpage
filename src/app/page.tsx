'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import PixiBackground from '@/components/PixiBackground';
import { useLanguage } from '@/components/LanguageProvider';

export default function Home() {
  const { t } = useLanguage();
  const [gravity, setGravity] = useState(false);
  const isSnapping = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (isSnapping.current) return;

      const scrollPos = window.scrollY;
      const threshold = window.innerHeight * 0.5;

      // 스냅: 아래로 내려갈 때 (중력 발동)
      if (scrollPos > threshold && !gravity) {
        isSnapping.current = true;
        setGravity(true);
        window.scrollTo({
          top: document.documentElement.scrollHeight,
          behavior: 'smooth'
        });
        setTimeout(() => { isSnapping.current = false; }, 1000);
      }
      // 상태 업데이트: 위로 올라올 때 (임계점 넘으면 중력 해제)
      else if (scrollPos <= threshold && gravity) {
        setGravity(false);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (isSnapping.current) {
        e.preventDefault();
        return;
      }

      // 최하단 근처에서 위로 휠을 굴리면 최상단으로 강제 스냅
      const isNearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 200;

      if (isNearBottom && e.deltaY < 0) {
        e.preventDefault();
        isSnapping.current = true;
        setGravity(false);
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
        setTimeout(() => { isSnapping.current = false; }, 1200);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [gravity]);

  return (
    <div className="relative min-h-[300vh] flex flex-col items-center overflow-x-hidden">
      <PixiBackground gravity={gravity} />

      {/* 2. 메인 콘텐츠 (스티키 히어로) */}
      <section className="h-screen flex flex-col items-center justify-center z-10 text-center px-4 max-w-4xl mx-auto pointer-events-none sticky top-0 mt-[-50px]">
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500 animate-in fade-in zoom-in duration-1000 break-keep">
          {t('hero.title')}
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 font-light tracking-wide max-w-2xl mx-auto animate-in slide-in-from-bottom-5 fade-in duration-1000 delay-300">
          {t('hero.subtitle')}
        </p>

        <div className="mt-12 flex gap-6 justify-center animate-in slide-in-from-bottom-5 fade-in duration-1000 delay-500">
          <a href="https://nuancevisual.com/projects" target="_blank" rel="noopener noreferrer" className="pointer-events-auto px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors cursor-pointer">
            {t('hero.explore')}
          </a>
          <a href="https://nuancevisual.com/dev-log" target="_blank" rel="noopener noreferrer" className="pointer-events-auto px-8 py-3 border border-white/20 text-white rounded-full hover:bg-white/10 transition-colors backdrop-blur-sm cursor-pointer">
            {t('hero.visitLab')}
          </a>
        </div>

        <div className="absolute bottom-10 left-0 right-0 text-center text-white/20 text-xs tracking-[0.5em] animate-pulse">
          SCROLL TO DISCOVER
        </div>
      </section>

      {/* 스크롤 여백용 빈 공간 */}
      <div className="h-[200vh]" />

      {/* 스크롤 여백용 빈 공간 */}
      <div className="h-[200vh]" />
    </div>
  );
}
