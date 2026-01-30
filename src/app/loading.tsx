export default function Loading() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 bg-black" />
      <div className="relative z-10 flex flex-col items-center animate-pulse px-4 max-w-4xl w-full">
        {/* 히어로 제목 스켈레톤 */}
        <div className="h-16 md:h-24 w-3/4 bg-white/5 rounded-2xl mb-6" />
        <div className="h-16 md:h-24 w-1/2 bg-white/5 rounded-2xl mb-8" />

        {/* 부제목 스켈레톤 */}
        <div className="h-6 w-2/3 bg-white/5 rounded-lg mb-4" />
        <div className="h-6 w-1/2 bg-white/5 rounded-lg mb-12" />

        {/* 버튼 스켈레톤 */}
        <div className="flex gap-6 justify-center">
          <div className="w-40 h-12 bg-white/10 rounded-full" />
          <div className="w-40 h-12 border border-white/10 rounded-full" />
        </div>
      </div>
    </div>
  );
}
