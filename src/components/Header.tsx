'use client';

import Link from 'next/link';
import { useLanguage } from './LanguageProvider';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

export default function Header() {
  const { t, language, setLanguage } = useLanguage();
  const pathname = usePathname();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ko' : 'en');
  };

  const navItems = [
    { key: 'nav.projects', href: '/projects' },
    { key: 'nav.devLog', href: '/dev-log' },
    { key: 'nav.support', href: '/support' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference text-white p-6 flex justify-between items-center backdrop-blur-sm bg-black/10">
      <Link href="/" className="text-2xl font-bold tracking-tighter hover:opacity-80 transition-opacity">
        NUANCE VISUAL
      </Link>

      <nav className="flex items-center gap-6 md:gap-8">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={`https://nuancevisual.com${item.href}`}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "text-sm font-medium tracking-wide hover:text-gray-300 transition-colors uppercase cursor-pointer",
              pathname === item.href && "text-blue-400"
            )}
          >
            {t(item.key)}
          </a>
        ))}

        <button
          onClick={toggleLanguage}
          className="text-xs font-bold border border-white/30 px-2 py-1 rounded hover:bg-white hover:text-black transition-all"
        >
          {language === 'en' ? 'EN' : 'KR'}
        </button>
      </nav>
    </header>
  );
}
