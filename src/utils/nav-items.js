/** 상단 메뉴의 페이지 링크 */
export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Me', to: '/about' },
  { label: 'Projects', to: '/projects' },
];

/** 홈 화면 섹션 바로가기 (id 는 각 섹션 컴포넌트의 id 와 같아야 합니다) */
export const SECTION_ITEMS = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

/** Hero 섹션과 같은 남색. 라이트/다크 모드와 상관없이 고정합니다. */
export const NAV_NAVY = '#1F2A44';

/** 헤더 높이(px): 메뉴 줄 64 + 홈 섹션 바로가기 줄 44 */
export const HEADER_HEIGHT = 64;
export const SECTION_NAV_HEIGHT = 44;
