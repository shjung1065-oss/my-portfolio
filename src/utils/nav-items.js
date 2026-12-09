/**
 * 상단 메뉴 링크
 * - to: 이동할 주소
 * - sectionId: 홈의 섹션으로 이동하는 메뉴 (홈에서는 페이지 이동 없이 부드럽게 스크롤)
 */
export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Me', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/#contact', sectionId: 'contact' },
];

/**
 * 홈 화면 섹션 바로가기
 * - id 는 각 섹션 컴포넌트의 id 와 같아야 합니다.
 * - number 는 홈 섹션 배지(SECTION 02 …)와 같은 번호로, 페이지 메뉴와 구분해 줍니다.
 */
export const SECTION_ITEMS = [
  { label: 'About', id: 'about', number: '02' },
  { label: 'Skills', id: 'skills', number: '03' },
  { label: 'Projects', id: 'projects', number: '04' },
  { label: 'Contact', id: 'contact', number: '05' },
];

/** Hero 섹션과 같은 남색. 라이트/다크 모드와 상관없이 고정합니다. */
export const NAV_NAVY = '#1F2A44';

/**
 * 헤더 높이(px): 메뉴 줄 64 + 홈 섹션 바로가기 줄 44
 * 섹션으로 이동할 때 남기는 위쪽 여백은 index.css 의 --header-offset 에서 관리합니다.
 */
export const HEADER_HEIGHT = 64;
export const SECTION_NAV_HEIGHT = 44;

/**
 * 상단 메뉴 항목이 지금 활성(현재 위치)인지 판단합니다.
 * - 섹션 메뉴(Contact): 홈에서 그 섹션이 보일 때
 * - Home: 홈이면서 섹션 메뉴의 섹션을 보고 있지 않을 때 (Home · Contact 가 동시에 켜지지 않도록)
 * - 그 외: 주소가 같거나 하위 주소일 때 (예: /projects/1 → Projects)
 *
 * @param {object} item - NAV_ITEMS 의 항목
 * @param {string} pathname - 현재 주소
 * @param {string} activeSectionId - 홈에서 지금 보이는 섹션 id
 * @returns {boolean}
 */
export const isNavItemActive = (item, pathname, activeSectionId) => {
  const isHome = pathname === '/';
  if (item.sectionId) return isHome && activeSectionId === item.sectionId;
  if (item.to === '/') {
    const sectionMenuIds = NAV_ITEMS.filter((navItem) => navItem.sectionId).map((navItem) => navItem.sectionId);
    return isHome && !sectionMenuIds.includes(activeSectionId);
  }
  return pathname === item.to || pathname.startsWith(`${item.to}/`);
};
