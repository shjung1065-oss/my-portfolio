import useMediaQuery from '@mui/material/useMediaQuery';

/** 기기 구분 기준 (px) */
export const MOBILE_MAX_WIDTH = 767;
export const DESKTOP_MIN_WIDTH = 1200;

/** sx 안에서 같은 기준을 쓰기 위한 미디어 쿼리 문자열 */
export const MOBILE_MEDIA = `@media (max-width: ${MOBILE_MAX_WIDTH + 0.98}px)`;
export const TOUCH_MEDIA = '@media (pointer: coarse)';

/**
 * useDeviceType 훅
 *
 * 화면 너비로 기기 종류를 구분합니다.
 * - 모바일: 767px 이하
 * - 태블릿: 768px ~ 1199px
 * - 데스크톱: 1200px 이상
 * 첫 화면부터 올바른 값을 쓰도록 noSsr 옵션을 켭니다. (레이아웃이 한 번 튀는 현상 방지)
 *
 * @returns {{ isMobile: boolean, isTablet: boolean, isDesktop: boolean }}
 *
 * Example usage:
 * const { isMobile, isTablet, isDesktop } = useDeviceType();
 */
function useDeviceType() {
  const isMobile = useMediaQuery(`(max-width: ${MOBILE_MAX_WIDTH + 0.98}px)`, { noSsr: true });
  const isDesktop = useMediaQuery(`(min-width: ${DESKTOP_MIN_WIDTH}px)`, { noSsr: true });

  return { isMobile, isTablet: !isMobile && !isDesktop, isDesktop };
}

export default useDeviceType;
