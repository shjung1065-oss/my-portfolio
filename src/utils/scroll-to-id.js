/**
 * id 로 찾은 요소까지 부드럽게 스크롤합니다.
 * 링크(<a href="#id">)의 onClick 에 연결하면, 요소가 있을 때만 기본 이동을 막고 smooth scroll 합니다.
 * (요소가 없으면 브라우저 기본 해시 이동이 그대로 동작합니다.)
 *
 * @param {string} id - 스크롤할 요소의 id
 * @returns {function} onClick 핸들러
 *
 * Example usage:
 * <Button href="#projects" onClick={ scrollToId('projects') }>프로젝트 보기</Button>
 */
/**
 * id 로 찾은 섹션까지 고정 헤더 높이만큼 띄워서 부드럽게 스크롤합니다.
 * 사용자가 '동작 줄이기'를 켠 경우에는 애니메이션 없이 바로 이동합니다.
 *
 * @param {string} id - 스크롤할 요소의 id
 * @param {number} offset - 위쪽에 남길 여백(px, 보통 헤더 높이) [기본값: 72]
 * @returns {boolean} 요소를 찾아 스크롤했으면 true
 *
 * Example usage:
 * smoothScrollToSection('skills', 72);
 */
export const smoothScrollToSection = (id, offset = 72) => {
  const target = document.getElementById(id);
  if (!target) return false;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: Math.max(top, 0), behavior: isReducedMotion ? 'auto' : 'smooth' });
  return true;
};

/**
 * 섹션 이동 시 위쪽에 남길 여백(px)을 index.css 의 --header-offset 에서 읽습니다.
 * (CSS scroll-margin-top 과 같은 값을 써서 어떤 방식으로 이동해도 위치가 같도록 함)
 *
 * @returns {number}
 */
export const getHeaderOffset = () => {
  const value = getComputedStyle(document.documentElement).getPropertyValue('--header-offset');
  return Number.parseFloat(value) || 80;
};

export const scrollToId = (id) => (event) => {
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
