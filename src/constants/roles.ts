export type UserRole = 'ADMIN' | 'USER';

export interface RoleTheme {
  gradient: string;
  glow: string;
  badge: string;
  isPremium: boolean;
}

export const ROLE_THEMES: Record<UserRole, RoleTheme | null> = {
  ADMIN: {
    gradient: "from-emerald-400 to-cyan-400",
    glow: "rgba(52,211,153,0.4)",
    badge: "/assets/badges/admin_badge_emerald.png",
    isPremium: true
  },
  USER: null, // 일반 유저는 기본 스타일
};
