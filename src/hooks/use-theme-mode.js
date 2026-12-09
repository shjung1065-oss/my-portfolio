import { useContext } from 'react';

import { ThemeModeContext } from '../utils/theme-mode.js';

/**
 * useThemeMode 훅
 *
 * 다크모드 상태와 전환 함수를 가져옵니다. ThemeModeProvider 안에서만 사용할 수 있습니다.
 *
 * @returns {{
 *   preference: 'light'|'dark'|'system',
 *   resolvedTheme: 'light'|'dark',
 *   isDark: boolean,
 *   toggleTheme: function
 * }}
 *
 * Example usage:
 * const { isDark, toggleTheme } = useThemeMode();
 */
function useThemeMode() {
  const context = useContext(ThemeModeContext);
  if (!context) {
    throw new Error('useThemeMode 는 ThemeModeProvider 안에서 사용해야 합니다.');
  }
  return context;
}

export default useThemeMode;
