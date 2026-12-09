import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import { createAppTheme } from '../../theme.js';
import {
  applyThemeToDocument,
  DARK_QUERY,
  getSystemTheme,
  readStoredPreference,
  startThemeTransition,
  storePreference,
  ThemeModeContext,
} from '../../utils/theme-mode.js';

/**
 * ThemeModeProvider 컴포넌트
 *
 * 다크모드 상태를 React Context 로 앱 전체에 제공하고, MUI 테마도 같은 모드로 맞춥니다.
 * - 처음 방문: 시스템 설정(prefers-color-scheme)을 따르고, 시스템 설정이 바뀌면 함께 바뀜
 * - 토글을 누르면: 사용자 선택을 localStorage 에 저장해 다음 방문에도 유지
 * - 실제 색은 <html data-theme> 에 따라 index.css 의 CSS 변수가 바꿈
 * 첫 화면 깜빡임은 index.html 의 인라인 스크립트가 React 보다 먼저 data-theme 을 넣어 막습니다.
 *
 * Props:
 * @param {node} children - 테마를 적용할 앱 [Required]
 *
 * Example usage:
 * <ThemeModeProvider><App /></ThemeModeProvider>
 */
function ThemeModeProvider({ children }) {
  const [preference, setPreference] = useState(readStoredPreference);
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);
  const resolvedTheme = preference === 'system' ? systemTheme : preference;

  /** 시스템 다크모드 설정 변경 감지 */
  useEffect(() => {
    const mediaQuery = window.matchMedia(DARK_QUERY);
    const handleChange = (event) => {
      startThemeTransition();
      setSystemTheme(event.matches ? 'dark' : 'light');
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  /** 화면을 그리기 전에 <html> 에 반영해 색이 한 프레임 어긋나지 않도록 함 */
  useLayoutEffect(() => {
    applyThemeToDocument(resolvedTheme);
  }, [resolvedTheme]);

  const toggleTheme = useCallback(() => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark';
    startThemeTransition();
    storePreference(next);
    setPreference(next);
  }, [resolvedTheme]);

  const muiTheme = useMemo(() => createAppTheme(resolvedTheme), [resolvedTheme]);

  const value = useMemo(
    () => ({ preference, resolvedTheme, isDark: resolvedTheme === 'dark', toggleTheme }),
    [preference, resolvedTheme, toggleTheme],
  );

  return (
    <ThemeModeContext.Provider value={ value }>
      <ThemeProvider theme={ muiTheme }>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}

export default ThemeModeProvider;
