// 프로젝트 상태 타입
export type ProjectStatus = 'dev' | 'released';

// 상세 페이지 섹션 타입
export interface ProjectSection {
  id: string;
  titleKey: string; // i18n 키
  content?: string; // 하드코딩된 내용 (fallback)
  contentKey?: string; // i18n 내용 키
}

// 프로젝트 데이터 타입
export interface ProjectData {
  id: string;
  slug: string;
  titleKey: string;
  descriptionKey: string;
  thumbnail: string;
  tags: string[];
  status: ProjectStatus;
  sections: ProjectSection[];
  externalLink?: string;
}

// 프로젝트 데이터 (영어/한국어 키 기반)
export const projects: ProjectData[] = [
  {
    id: 'landing-page',
    slug: 'landing-page',
    titleKey: 'projectData.landingPage.title',
    descriptionKey: 'projectData.landingPage.description',
    thumbnail: '/projects/landingpage.png',
    tags: ['Next.js 16', 'Prisma', 'PixiJS 8', 'Tailwind CSS 4'],
    status: 'released',
    sections: [
      {
        id: 'overview',
        titleKey: 'projectData.landingPage.sections.overview.title',
        contentKey: 'projectData.landingPage.sections.overview.content',
      },
      {
        id: 'tech-stack',
        titleKey: 'projectData.landingPage.sections.techStack.title',
        contentKey: 'projectData.landingPage.sections.techStack.content',
      },
    ],
  },
  {
    id: 'code-island',
    slug: 'code-island',
    titleKey: 'projectData.codeIsland.title',
    descriptionKey: 'projectData.codeIsland.description',
    thumbnail: '/projects/code-island.jpg',
    tags: ['PixiJS', 'TypeScript', 'Pixel Art', 'Top-View 2D'],
    status: 'dev',
    sections: [
      {
        id: 'overview',
        titleKey: 'projectData.codeIsland.sections.overview',
        content: `
코드 아일랜드는 탑뷰 시점의 픽셀 아트 2D 어드벤처 게임입니다.

플레이어는 프로그래밍 언어들이 의인화된 섬에서 모험을 떠납니다.
        `.trim(),
      },
      {
        id: 'gameplay',
        titleKey: 'projectData.codeIsland.sections.gameplay',
        content: `
- **탑뷰 2D**: 클래식한 RPG 스타일의 시점
- **픽셀 아트**: 손으로 그린 정교한 스프라이트
- **프로그래밍 컨셉**: 언어별 특성이 게임 메카닉에 반영
        `.trim(),
      },
    ],
  },
];

// ID로 프로젝트 찾기
export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((p) => p.slug === slug);
}
