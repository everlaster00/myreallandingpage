'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * DynamicFavicon: Canvas API를 사용하여 브라우저 탭의 파비콘을 실시간으로 애니메이션화합니다.
 * 'Cybertech N Glitch' 컨셉: 렉을 유발하는 무한 루프와 마우스 이벤트를 제거하고,
 * 사용자의 액션이 있을 때만 '지직거리는' 글리치 효과를 12fps로 출력합니다.
 */
const faviconSize = 32;

export default function DynamicFavicon() {
  const pathname = usePathname();
  // 정적 파비콘 '딱 하나' 노출을 보장하기 위한 초기값
  const [currentUrl, setCurrentUrl] = useState<string>('/icon.png');

  const isPulseRef = useRef(false);
  const rafRef = useRef<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const lastFrameTimeRef = useRef(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // 애니메이션 제어 통합 함수
  const stopAnimation = () => {
    isPulseRef.current = false;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  };

  useEffect(() => {
    // 캔버스 초기화
    if (!canvasRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = faviconSize;
      canvas.height = faviconSize;
      canvasRef.current = canvas;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const fps = 12;
    const frameInterval = 1000 / fps;

    const render = (currentTime: number) => {
      // 내비게이션 등으로 애니메이션이 중단된 상태면 즉시 탈출
      if (!isPulseRef.current) {
        ctx.fillStyle = '#0A0A0A';
        ctx.fillRect(0, 0, faviconSize, faviconSize);
        // 기본 N 로고 그리기
        const padding = 6, w = faviconSize - padding * 2, h = faviconSize - padding * 2;
        ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = '#999999'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(padding, padding + h); ctx.lineTo(padding, padding);
        ctx.lineTo(padding + w, padding + h); ctx.lineTo(padding + w, padding); ctx.stroke();
        setCurrentUrl(canvas.toDataURL('image/png'));
        return;
      }

      // 프레임 제어
      if (currentTime - lastFrameTimeRef.current < frameInterval) {
        rafRef.current = requestAnimationFrame(render);
        return;
      }
      lastFrameTimeRef.current = currentTime;

      // 배경 및 본체
      ctx.fillStyle = '#0A0A0A';
      ctx.fillRect(0, 0, faviconSize, faviconSize);

      const padding = 6;
      const w = faviconSize - padding * 2;
      const h = faviconSize - padding * 2;

      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#999999';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(padding, padding + h);
      ctx.lineTo(padding, padding);
      ctx.lineTo(padding + w, padding + h);
      ctx.lineTo(padding + w, padding);
      ctx.stroke();

      // 글리치 효과
      ctx.strokeStyle = '#A0FEFF';
      ctx.lineWidth = 4.5;
      ctx.shadowBlur = 6;
      ctx.shadowColor = '#00F2FF';
      ctx.beginPath();
      ctx.moveTo(padding, padding + h);
      ctx.lineTo(padding, padding);
      ctx.lineTo(padding + w, padding + h);
      ctx.lineTo(padding + w, padding);
      ctx.stroke();

      ctx.shadowBlur = 2;
      ctx.shadowColor = '#FFFFFF';
      ctx.strokeStyle = '#BFFFFF';
      ctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        const rx = Math.random() * faviconSize;
        const ry = Math.random() * faviconSize;
        const len = 4 + Math.random() * 12;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        if (Math.random() > 0.5) ctx.lineTo(rx + len, ry);
        else ctx.lineTo(rx, ry + len);
        ctx.stroke();
      }
      ctx.shadowBlur = 0;

      setCurrentUrl(canvas.toDataURL('image/png'));
      rafRef.current = requestAnimationFrame(render);
    };

    const triggerPulse = () => {
      if (isPulseRef.current) return;
      isPulseRef.current = true;
      rafRef.current = requestAnimationFrame(render);

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        isPulseRef.current = false;
        // render 함수가 isPulseRef: false인 상태에서 마지막 한 프레임을 정적으로 그릴 것임
      }, 700);
    };

    // 내비게이션 시 초기화 및 정적 렌더링 1회
    stopAnimation();
    setCurrentUrl('/icon.png');
    requestAnimationFrame(render);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        triggerPulse();
      } else {
        stopAnimation();
        // 화면이 안 보일 때는 정적 이미지로 복구해서 리소스 낭비와 아이콘 고착(Frozen) 방지
        setCurrentUrl('/icon.png');
      }
    };

    window.addEventListener('scroll', triggerPulse, { passive: true });
    window.addEventListener('mousedown', triggerPulse);
    window.addEventListener('focus', triggerPulse);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopAnimation();
      window.removeEventListener('scroll', triggerPulse);
      window.removeEventListener('mousedown', triggerPulse);
      window.removeEventListener('focus', triggerPulse);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [pathname]);

  return (
    <>
      <link rel="icon" href={currentUrl} />
      <link rel="shortcut icon" href={currentUrl} />
      <link rel="apple-touch-icon" href="/icon.png" />
    </>
  );
}
