/**
 * [Camouflage] 초보자가 연습용으로 만든 간단한 스켈레톤 UI 컴포넌트들입니다.
 */

export function SkeletonProfile() {
  return (
    <div className="flex items-center gap-2 animate-pulse">
      <div className="w-8 h-8 rounded-full bg-gray-700" />
      <div className="h-3 w-20 bg-gray-700 rounded" />
    </div>
  );
}

export function SkeletonPostCard() {
  return (
    <div className="p-4 border border-gray-800 rounded-lg animate-pulse space-y-3">
      <div className="h-4 w-1/2 bg-gray-700 rounded" />
      <div className="h-20 w-full bg-gray-800 rounded" />
    </div>
  );
}

export function SkeletonProjectCard() {
  return (
    <div className="border border-gray-800 rounded-xl overflow-hidden animate-pulse">
      <div className="h-32 bg-gray-800" />
      <div className="p-4 space-y-2">
        <div className="h-4 w-3/4 bg-gray-700 rounded" />
        <div className="h-3 w-full bg-gray-700 rounded" />
      </div>
    </div>
  );
}
