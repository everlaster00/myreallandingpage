'use client';

/**
 * [Camouflage] PixiJS 물리 엔진을 제거하고 순수 CSS 애니메이션으로 대체된 배경 컴포넌트입니다.
 * 초보자가 CSS 공부를 하여 만든 것 같은 느낌을 줍니다.
 */
export default function PixiBackground({ gravity = false }: { gravity?: boolean }) {
  return (
    <div className={`fixed inset-0 transition-colors duration-1000 ${gravity ? 'bg-gray-800' : 'bg-black'} overflow-hidden`}>
      {/* 몽환적인 그라데이션 배경 */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-black to-purple-900/20" />

      {/* 초보자가 만든 듯한 둥둥 떠다니는 장식적인 원들 */}
      <div className="absolute top-[10%] left-[15%] w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[20%] right-[10%] w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-700" />
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] animate-pulse delay-1000" />

      {/* 중력 발동 시 나타나는 바닥 장식 */}
      <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-opacity duration-1000 ${gravity ? 'opacity-100' : 'opacity-0'}`} />
    </div>
  );
}
