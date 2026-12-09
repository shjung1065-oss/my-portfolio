import { createContext } from 'react';

/**
 * 다크모드 공통 상수 · 함수
 *
 * - 저장 값: localStorage['portfolio-theme'] = 'light' | 'dark' (없으면 시스템 설정을 따름)
 * - 적용 방식: <html data-theme="light|dark"> → index.css 의 CSS 변수가 바뀜
 * ⚠️ STORAGE_KEY 를 바꾸면 index.html 의 깜빡임 방지 스크립트도 함께 바꿔야 합니다.
 */
export const STORAGE_KEY = 'portfolio-theme';
export const DARK_QUERY = '(prefers-color-scheme: dark)';

/** 색이 바뀌는 애니메이션 시간(ms). index.css 의 --theme-transition-duration 과 맞춤 */
const TRANSITION_MS = 500;

export const ThemeModeContext = createContext(null);

/** 시스템(OS · 브라우저) 설정이 다크인지 확인 */
export const getSystemTheme = () => (window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light');

/** 저장된 사용자 선택을 읽음. 없거나 읽을 수 없으면 'system' */
export const readStoredPreference = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : 'system';
  } catch {
    return 'system';
  }
};

/** 사용자 선택을 저장 (시크릿 모드 등에서 실패해도 동작은 계속) */
export const storePreference = (preference) => {
  try {
    if (preference === 'system') window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, preference);
  } catch {
    /* 저장할 수 없는 환경: 이번 방문에서만 유지 */
  }
};

/** <html> 에 테마를 적용. 폼 · 스크롤바 같은 브라우저 기본 UI 도 같은 색 모드를 쓰도록 color-scheme 을 맞춤 */
export const applyThemeToDocument = (theme) => {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme;
};

let transitionTimer = 0;

/**
 * 테마가 바뀌는 순간에만 색 애니메이션을 켭니다.
 * 평소에는 꺼 두어 첫 로딩 · 페이지 이동 때 색이 번지듯 바뀌는 현상을 막습니다.
 * '동작 줄이기' 설정이면 애니메이션 없이 바로 바꿉니다.
 */
export const startThemeTransition = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  root.setAttribute('data-theme-animating', '');
  window.clearTimeout(transitionTimer);
  transitionTimer = window.setTimeout(() => root.removeAttribute('data-theme-animating'), TRANSITION_MS + 100);
};
