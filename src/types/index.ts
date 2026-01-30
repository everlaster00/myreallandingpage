/**
 * 프로젝트 공통 타입 정의
 * 
 * 여러 컴포넌트에서 재사용되는 타입들을 중앙 관리합니다.
 */

/**
 * 사용자 역할 타입
 */
export type UserRole = 'ADMIN' | 'USER';

/**
 * 사용자 프로필 정보
 * MyPageClient, DisplayUser 등에서 사용
 */
export interface UserProfile {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  nickname?: string | null;
  role?: UserRole;
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * 댓글에 표시되는 사용자 정보 (최소한의 필드만 포함)
 */
export interface CommentUserInfo {
  id: string;
  name?: string | null;
  nickname?: string | null;
  image?: string | null;
  role?: UserRole;
  isDeleted?: boolean;
}

/**
 * 댓글 데이터 타입
 * CommentSystem, MyPageClient 등에서 사용
 */
export interface CommentData {
  id: string;
  content: string;
  nickname?: string | null;
  ip?: string | null;
  userId?: string | null;
  visitorId?: string | null;
  targetType: string;
  targetId: string;
  postId?: string | null;
  parentId?: string | null;
  isSoftDeleted?: boolean;
  isBlinded?: boolean;
  createdAt: Date;
  updatedAt: Date;
  isEdited?: boolean;
  user?: CommentUserInfo | null;
  post?: { title: string } | null;
  _count?: { replies: number };
  replies?: CommentData[];
}

/**
 * 마이페이지에 전달되는 사용자 데이터
 */
export interface MyPageUserData extends UserProfile {
  comments: CommentData[];
}

/**
 * 서버 액션 결과 타입
 */
export interface ActionResult<T = undefined> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * OAuth 프로필 공통 필드
 */
export interface OAuthProfileBase {
  id?: string;
  sub?: string;
  name?: string;
  email?: string | null;
  picture?: string;
  avatar_url?: string;
  image?: string;
}

/**
 * Naver OAuth 프로필
 */
export interface NaverProfile {
  response: {
    id: string;
    name?: string;
    email?: string;
    nickname?: string;
    profile_image?: string;
  };
}

/**
 * Twitter OAuth 프로필 (v2)
 */
export interface TwitterProfile {
  data: {
    id: string;
    name: string;
    username: string;
    email?: string;
    profile_image_url?: string;
  };
}

/**
 * 딕셔너리 타입 (다국어 지원용)
 */
export type Dictionary = {
  [key: string]: string | Dictionary;
};
