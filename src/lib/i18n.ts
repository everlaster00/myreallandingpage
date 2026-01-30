// 언어 타입 정의 (영어 'en', 한국어 'ko')
export type Language = 'en' | 'ko';

// [Configuration] 프로젝트 전역에서 공유되는 설정 및 상수
const SHARED_CONFIG = {
  email: 'nuancevisual@naver.com',
  since: '2026',
};

// [Brand Identity] 다국어 대응 브랜드 명칭 정의
const BRAND_NAMES = {
  en: {
    full: 'Nuance Visual Creative',
    short: 'Nuance Visual',
    pulse: 'Nuance Pulse',
  },
  ko: {
    full: '뉘앙스 비주얼 스튜디오',
    short: '뉘앙스 비주얼',
    pulse: '뉘앙스 펄스',
  },
};

// [Terminologies] 네비게이션 및 공통 UI 용어
const TERMS = {
  en: {
    projects: 'Projects',
    devLog: 'Dev Log',
    support: 'Support',
    allLogs: 'All Logs',
    general: 'General',
    viewDevLog: 'View Dev Log',
    intro: 'Intro',
  },
  ko: {
    projects: '프로젝트',
    devLog: '개발 일지',
    support: '후원',
    allLogs: '모든 기록',
    general: '일반',
    viewDevLog: '개발 일지 보기',
    intro: '소개',
  },
};

// [Project Titles] 작품 제목
const PROJECT_TITLES = {
  landing: {
    en: 'Nuance Visual Landing Page',
    ko: '뉘앙스 비주얼 랜딩 페이지',
  },
  codeIsland: {
    en: 'Code Island',
    ko: '코드 아일랜드',
  },
};

// 다국어 지원을 위한 텍스트 사전
export const dictionaries = {
  en: {
    nav: {
      projects: TERMS.en.projects.toUpperCase(), // 'PROJECTS'
      devLog: TERMS.en.devLog.toUpperCase(),     // 'DEV LOG'
      support: TERMS.en.support.toUpperCase(),   // 'SUPPORT'
    },
    hero: {
      title: BRAND_NAMES.en.full,
      subtitle: 'Algorithm as Art & Interactive Experiences',
      explore: 'Explore Work',
      visitLab: 'Browse Dev Log',
    },
    projects: {
      title: TERMS.en.projects,
      description: 'A collection of games and interactive media.',
      devBadge: 'In Dev',
      backToList: `Back to ${TERMS.en.projects}`,
      comments: 'Comments',
      toc: 'Table of Contents',
      blind: 'Blind',
      unblind: 'Unblind',
      blindedUser: 'Blocked User',
      blindedMessage: 'This comment has been blinded by the administrator.',
      viewDevLog: TERMS.en.viewDevLog,
      intro: TERMS.en.intro,
      edited: '(Edited)',
      justNow: 'just now',
      emptyComments: 'Be the first to leave a message you want to convey.',
      deletedMessage: 'This comment has been deleted.',
      unknownUser: 'Unknown',
      placeholderGuest: 'Leave a message you want to convey.',
      placeholderUserPrefix: 'Hey ',
      placeholderUserSuffix: ', tell us your story.',
      nickname: 'Nickname (Lurker)',
      password: 'Password',
      rememberMe: 'Remember Info',
      tooltipRemember: 'Remembers device info for automatic entry.',
      submit: 'Submit',
      update: 'Update',
      submitting: 'Sending...',
      cancel: 'Cancel',
      passwordConfirm: 'Confirm Password',
      deleteTitle: 'Delete',
      passwordConfirmSuffix: ' - Please enter your password.',
      charUnit: ' chars',
      lineUnit: ' lines',
    },
    devLog: {
      title: TERMS.en.devLog,
      description: "Voyage Log: Recording the development journey and technical signals of Nuance Visual Studio.",
      allLogs: TERMS.en.allLogs,
      general: TERMS.en.general,
      postContent: 'Body',
      emptyLogs: 'No posts yet.',
      emptyLogsSub: 'Signals will appear here once the administrator sends the first transmission.',
      comments: 'Comments',
    },
    support: {
      title: TERMS.en.support,
      description: 'This page is currently being prepared to reflect healthy and wholesome values.\nWe are periodically conceptualizing and refining it to welcome you with a more complete version.',
      donate: 'Support Artistic Creation (Not Yet Implemented)',
    },
    footer: {
      contact: 'Get in Touch',
      email: SHARED_CONFIG.email,
      copyright: `© ${SHARED_CONFIG.since} ${BRAND_NAMES.en.full}. All rights reserved.`,
      slogan: 'Algorithm Art, Interactive Experiences, and Advanced Engineering Solutions.',
      subSlogan: 'Crafted with passion for high-performance brands.',
      explore: 'Site Map',
      work: TERMS.en.projects, // 'Projects'
      devLog: TERMS.en.devLog, // 'Dev Log'
      legal: 'Legal',
      tos: 'Terms of Service',
      privacy: 'Privacy Policy',
      cookies: 'Cookie Policy',
      connect: 'Connect',
      secure: `${BRAND_NAMES.en.pulse}: Operational`,
      maintenance: `${BRAND_NAMES.en.pulse}: Under Maintenance`,
    },
    projectData: {
      landingPage: {
        title: PROJECT_TITLES.landing.en,
        description: 'A study project creating a personal landing page using Next.js and Tailwind CSS.',
        sections: {
          overview: {
            title: 'Overview',
            content: `This is a personal landing page project built by a student. I focused on building a clean UI and learning the basics of Next.js and React hooks.
            
**Goals**:
- **UI/UX**: Practicing responsive design with Tailwind CSS.
- **Interactions**: Implementing simple animations using CSS and Framer Motion.
- **I18n**: Learning how to handle multiple languages in a web app.

**What I Learned**:
- How to structure components in Next.js.
- Using React hooks like useState and useEffect for simple logic.
- Basic styling with utility-first CSS framework.`
          },
          techStack: {
            title: 'Tech Stack',
            content: `- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React`
          },
        },
      },
      codeIsland: {
        title: PROJECT_TITLES.codeIsland.en,
        description: 'Top-view pixel art 2D adventure game with programming themes.',
        sections: {
          overview: 'Overview',
          gameplay: 'Gameplay',
        },
      },
    },
    error: {
      notFound: {
        title: '404 - Page Not Found',
        message: 'The page you are looking for might have been moved or deleted. Use the button below to return home.',
        backToHome: 'Go to Home',
        goBack: 'Go Back',
      },
    },
    blocked: {
      description: 'Too many requests..\nThe system is catching its breath.\nThe door will open again soon.\nPlease wait a moment.',
      retry: 'Retry',
      retryAvailable: 'Retry available in',
      goHome: 'Go to Main',
    },
    auth: {
      loginTitle: 'Nuance Visual Login',
      loginSubtitle: 'Connect signals with your social account.',
      naver: 'Continue with Naver',
      google: 'Continue with Google',
      github: 'Continue with GitHub',
      twitter: 'Connect with X(Twitter)',
      rememberMe: 'Keep me logged in',
      rememberMeSub: 'Reducing checks on public devices is recommended.',
      legalNotice: 'By logging in, you agree to our Terms and Privacy Policy.',
      backToHome: 'Back to Home',
      logout: 'Logout',
      adminDashboard: 'Admin Dashboard',
      userFallback: 'User',
      signIn: 'LOGIN',
    },
    admin: {
      accessGranted: 'Admin Access Granted',
      newPost: 'Create New Post',
      collapse: 'Collapse',
      category: 'Category',
      title: 'Title',
      titlePlaceholder: 'Enter post title',
      imageUrl: 'Image URL (Optional)',
      imageNotice: 'Will be replaced by direct upload later',
      content: 'Content',
      contentPlaceholder: 'Write post content...',
      publishing: 'Publishing...',
      publish: 'Publish Post',
      error: 'An error occurred.',
      networkError: 'Network error occurred.',
      categories: {
        general: '📢 General / Notice',
        'landing-page': '🌐 Nuance Landing Page',
        'code-island': '🏝️ Code Island',
      }
    },
    myPage: {
      title: 'My Page',
      profileTitle: 'My Profile',
      edit: 'Edit',
      nickname: 'Nickname',
      nicknamePlaceholder: 'Enter nickname',
      nicknameBanned: 'The word "{{word}}" is restricted.',
      nicknameLengthMember: 'Nickname must be between 2 and 15 characters.',
      nicknameLengthGuest: 'Nickname must be between 2 and 10 characters.',
      cancel: 'Cancel',
      save: 'Save',
      noEmail: 'No email info',
      recentComments: 'Recent Comments',
      postSharp: 'Post #',
      noActivity: 'No recent activity.',
      accountManagement: 'Account Management',
      withdraw: 'Withdraw Membership',
      withdrawNotice: 'Personal info is deleted, but comments remain as "Withdrawn Member".',
      withdrawBtn: 'Withdraw',
      withdrawConfirm: 'Are you sure you want to withdraw? This action cannot be undone and existing comments will be displayed as "Withdrawn Member".',
      withdrawSuccess: 'Withdrawal successful.',
    },
  },
  ko: {
    nav: {
      projects: TERMS.ko.projects,
      devLog: TERMS.ko.devLog,
      support: TERMS.ko.support,
    },
    hero: {
      title: BRAND_NAMES.ko.full,
      subtitle: '알고리즘 아트 & 인터랙티브 경험',
      explore: '프로젝트 둘러보기',
      visitLab: '개발 일지 둘러보기',
    },
    projects: {
      title: TERMS.ko.projects,
      description: '게임 및 인터랙티브 미디어 컬렉션.',
      devBadge: '개발 중',
      backToList: `${TERMS.ko.projects} 목록으로`,
      comments: '댓글',
      toc: '목차',
      blind: '블라인드',
      unblind: '블라인드 해제',
      blindedUser: '차단된 사용자',
      blindedMessage: '관리자에 의해 블라인드 처리된 댓글입니다.',
      viewDevLog: TERMS.ko.viewDevLog,
      intro: TERMS.ko.intro,
      edited: '(수정됨)',
      justNow: '방금 전',
      emptyComments: '전하고 싶은 말씀, 가장 먼저 들려주세요.',
      deletedMessage: '삭제된 댓글입니다.',
      unknownUser: 'Unknown',
      placeholderGuest: '전하고 싶으신 말씀을 남겨주세요.',
      placeholderUserPrefix: '',
      placeholderUserSuffix: '님, 이야기를 들려주세요.',
      nickname: '닉네임 (Lurker)',
      password: '비밀번호',
      rememberMe: '정보 기억',
      tooltipRemember: '기기 정보를 기억하여 자동 입력합니다.',
      submit: '등록',
      update: '수정완료',
      submitting: '송신 중...',
      cancel: '취소',
      passwordConfirm: '비밀번호 확인',
      deleteTitle: '삭제',
      passwordConfirmSuffix: '을 위해 비밀번호를 입력해주세요.',
      charUnit: '자',
      lineUnit: '줄',
    },
    devLog: {
      title: TERMS.ko.devLog,
      description: "항해 일지: 뉘앙스 비주얼 스튜디오의 개발 여정과 기술적 신호들을 기록합니다.",
      allLogs: TERMS.ko.allLogs,
      general: TERMS.ko.general,
      postContent: '본문',
      emptyLogs: '아직 포스트가 없어요.',
      emptyLogsSub: '관리자가 첫 신호를 보내면 여기에 표시됩니다.',
      comments: '댓글',
    },
    support: {
      title: TERMS.ko.support,
      description: '건전한 가치를 담은 페이지가 될 수 있도록 아직 준비중인 페이지입니다.\n정기적으로 구상하며 보다 완벽한 모습으로 찾아뵙겠습니다.',
      donate: '창작 활동 후원하기(미구현)',
    },
    footer: {
      contact: '연락하기',
      email: SHARED_CONFIG.email,
      copyright: `© ${SHARED_CONFIG.since} ${BRAND_NAMES.ko.full}. All rights reserved.`,
      slogan: '디지털 아트, 인터랙티브 경험, 그리고 고성능 엔지니어링 솔루션.',
      subSlogan: '프리미엄 브랜드를 위한 열정으로 빚어낸 결과물.',
      explore: '사이트 맵',
      work: `${TERMS.ko.projects} 목록`, // '프로젝트 목록'
      devLog: TERMS.ko.devLog,          // '개발 일지'
      legal: '법적 고지',
      tos: '이용약관',
      privacy: '개인정보처리방침',
      cookies: '쿠키 정책',
      connect: '메일',
      secure: `${BRAND_NAMES.ko.pulse}: 시스템 정상`,
      maintenance: `${BRAND_NAMES.ko.pulse}: 시스템 점검 중`,
    },
    projectData: {
      landingPage: {
        title: PROJECT_TITLES.landing.ko,
        description: 'Next.js와 Tailwind CSS를 공부하며 만든 개인 포트폴리오 사이트입니다.',
        sections: {
          overview: {
            title: '개요',
            content: `Next.js를 처음 배우면서 제작한 개인 랜딩 페이지 프로젝트입니다. 깔끔한 UI 구성과 기본적인 리액트 훅을 활용한 인터랙션 구현에 집중했습니다.

**공부한 내용**:
- **반응형 디자인**: Tailwind CSS를 활용한 모바일/데스크탑 대응 연습.
- **인터랙션**: 간단한 애니메이션과 스크롤 효과 구현.
- **다국어 처리**: 한국어와 영어 두 가지 버전으로 사이트를 구성하는 방법 학습.

**주요 성과**:
- Next.js의 폴더 구조와 컴포넌트 분리 학습.
- useState, useEffect 등 기본적인 리액트 훅 활용 능력 향상.
- CSS 그라데이션과 레이아웃 구성 방법 익히기.`
          },
          techStack: {
            title: '기술 스택',
            content: `- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React`
          },
        },
      },
      codeIsland: {
        title: PROJECT_TITLES.codeIsland.ko,
        description: '프로그래밍 테마의 톱뷰 픽셀 아트 2D 어드벤처 게임.',
        sections: {
          overview: '개요',
          gameplay: '게임플레이',
        },
      },
    },
    error: {
      notFound: {
        title: '404: Not Found',
        message: '주소가 변경되었거나 삭제되었을 수 있습니다. 아래 버튼을 통해 홈으로 돌아가실 수 있습니다.',
        backToHome: '메인으로 돌아가기',
        goBack: '뒤로 돌아가기',
      },
    },
    blocked: {
      description: '너무 잦은 요청입니다..\n시스템이 잠시 숨을 고르고 있어요.\n홈페이지의 문은 곧 다시 열릴 예정입니다.\n잠시만 기다려 주세요.',
      retry: '다시 시도하기',
      retryAvailable: '초 후 가능',
      goHome: '메인으로 돌아가기',
    },
    auth: {
      loginTitle: 'Nuance Visual Login',
      loginSubtitle: '소셜 계정으로 신호를 연결하세요.',
      naver: '네이버로 시작하기',
      google: 'Google 계정으로 계속',
      github: 'GitHub로 인증하기',
      twitter: 'X(Twitter)로 연결',
      rememberMe: '로그인 상태 유지',
      rememberMeSub: '공용 기기에서는 체크를 해제하는 것을 권장합니다.',
      legalNotice: '로그인 시 서비스 이용약관 및 개인정보 처리방침에 동의하는 것으로 간주됩니다.',
      backToHome: '홈으로 돌아가기',
      logout: '로그아웃',
      adminDashboard: '관리자 대시보드',
      userFallback: '사용자',
      signIn: '로그인',
    },
    admin: {
      accessGranted: '관리자 권한 승인됨',
      newPost: '새 포스트 작성',
      collapse: '접기',
      category: '카테고리',
      title: '제목',
      titlePlaceholder: '포스트 제목을 입력하세요',
      imageUrl: '이미지 URL (선택)',
      imageNotice: '나중에 직접 업로드 기능으로 대체될 예정',
      content: '내용',
      contentPlaceholder: '포스트 내용을 작성하세요...',
      publishing: '게시 중...',
      publish: '포스트 게시',
      error: '오류가 발생했습니다.',
      networkError: '네트워크 오류가 발생했습니다.',
      categories: {
        general: '📢 일반 / 공지',
        'landing-page': '🌐 Nuance Landing Page',
        'code-island': '🏝️ Code Island',
      }
    },
    myPage: {
      title: '마이페이지',
      profileTitle: '내 프로필',
      edit: '수정하기',
      nickname: '닉네임',
      nicknamePlaceholder: '닉네임을 입력하세요',
      nicknameBanned: '사용불가 단어({{word}})가 포함되어 있습니다.',
      nicknameLengthMember: '닉네임은 2자에서 15자 사이여야 합니다.',
      nicknameLengthGuest: '닉네임은 2자에서 10자 사이여야 합니다.',
      cancel: '취소',
      save: '저장',
      noEmail: '이메일 정보 없음',
      recentComments: '최근 활동 (댓글)',
      postSharp: '게시물 #',
      noActivity: '최근 활동이 없습니다.',
      accountManagement: '계정 관리',
      withdraw: '회원 탈퇴',
      withdrawNotice: '개인정보는 삭제되지만, 작성한 댓글은 \'탈퇴한 회원\'으로 남겨집니다.',
      withdrawBtn: '탈퇴하기',
      withdrawConfirm: '정말로 탈퇴하시겠습니까? 이 작업은 되돌릴 수 없으며, 기존 댓글은 "탈퇴한 회원"으로 표시됩니다.',
      withdrawSuccess: '성공적으로 탈퇴되었습니다.',
    },
  },
};

// 기본 언어 설정 (영어)
export const defaultLanguage: Language = 'en';
