'use client';

import { useLanguage } from '@/components/LanguageProvider';

interface DevBadgeProps {
  className?: string;
}

/**
 * 개발 중 프로젝트에 표시되는 대각선 리본 라벨
 * 카드 우상단에 위치하며, 부모 요소에 relative + overflow-hidden 필요
 */
export default function DevBadge({ className = '' }: DevBadgeProps) {
  const { t } = useLanguage();

  return (
    <div
      className={`
        absolute -right-8 top-4 z-10
        w-28 py-1
        bg-gradient-to-r from-amber-500 to-orange-500
        text-center text-[10px] font-bold text-white uppercase tracking-wider
        shadow-lg shadow-orange-500/30
        rotate-45
        ${className}
      `}
    >
      {t('projects.devBadge')}
    </div>
  );
}
