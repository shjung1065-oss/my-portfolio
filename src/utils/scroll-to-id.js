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
export const scrollToId = (id) => (event) => {
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
