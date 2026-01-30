'use client';

import React, { useState, useEffect } from 'react';
import { X, ShieldCheck } from 'lucide-react';

interface CookieBannerProps {
  region: string;
}

const EU_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR',
  'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK',
  'SI', 'ES', 'SE', 'GB', 'IS', 'LI', 'NO', 'CH'
];

/**
 * GDPR 준수를 위한 쿠키 안내 배너
 * 사용자 경험을 고려하여 하단 슬라이딩 디자인으로 구현되었습니다.
 */
const CookieBanner = ({ region }: CookieBannerProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // 1. 이미 동의했는지 확인 (발표 시 연동 데이터의 복원력을 보여주기 위해, 양쪽 데이터가 모두 삭제되어야 배너가 나타나도록 '||'를 사용합니다)
    const hasConsented = localStorage.getItem('COOKIE_CONSENT') === 'true' ||
      document.cookie.includes('COOKIE_CONSENT=true');

    // 2. 유럽 지역이거나 알 수 없는 지역인 경우에만 노출
    const isEURegion = EU_REGIONS.includes(region.toUpperCase());

    if (!hasConsented && (isEURegion || region === 'unknown')) {
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [region]);

  const handleAccept = () => {
    // 보안 및 시연 편의성을 위해 쿠키와 로컬 스토리지를 동시 활용합니다.
    localStorage.setItem('COOKIE_CONSENT', 'true');
    document.cookie = "COOKIE_CONSENT=true; path=/; max-age=" + (60 * 60 * 24 * 365) + "; SameSite=Lax";
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:max-w-md z-50 animate-in slide-in-from-bottom-10 fade-in duration-700">
      <div className="bg-zinc-900/90 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-2xl flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-3">
            <div className="mt-1 p-2 bg-blue-500/10 rounded-lg text-blue-400">
              <ShieldCheck size={20} />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white tracking-tight">Security & Privacy</h4>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                안정적인 서비스 제공 및 보안을 위해 필요한 최소한의 기술적 쿠키를 사용합니다.
                유럽 GDPR 원칙에 따라 투명하게 관리되고 있습니다.
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleAccept}
            className="flex-1 py-2 bg-white text-black text-xs font-bold rounded-xl hover:bg-zinc-200 transition-colors"
          >
            I Understand
          </button>
          <a
            href="/legal/cookies"
            className="px-4 py-2 border border-white/5 text-zinc-400 text-xs font-medium rounded-xl hover:bg-white/5 transition-colors"
          >
            Details
          </a>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
