import { createTheme } from '@mui/material/styles';

/**
 * 모드별 MUI 팔레트
 * - 색상 값은 index.css 의 CSS 변수(컬러 팔레트 디자인 시스템)와 같은 값입니다.
 * - 대부분의 화면 색상은 CSS 변수로 지정하고, palette 는 MUI 기본 컴포넌트(Tooltip, Alert, Dialog 등)의 계산용입니다.
 */
const PALETTES = {
  light: {
    mode: 'light',
    primary: { main: '#70B51F', light: '#A3D16A', dark: '#4F8A12' },
    secondary: { main: '#00703C' },
    text: { primary: '#222222', secondary: '#555555' },
    background: { default: '#FFFFFF', paper: '#F3F3F3' },
  },
  dark: {
    mode: 'dark',
    primary: { main: '#8DC64A', light: '#A3D16A', dark: '#5E8F2A' },
    secondary: { main: '#4CC38A' },
    text: { primary: '#EDEDED', secondary: '#B8B8B8' },
    background: { default: '#16191D', paper: '#22262C' },
  },
};

/**
 * MUI 테마를 만듭니다.
 *
 * @param {'light'|'dark'} mode - 색 모드 [기본값: 'light']
 * @returns {object} MUI 테마
 *
 * Example usage:
 * const theme = createAppTheme('dark');
 */
export const createAppTheme = (mode = 'light') => createTheme({
  palette: PALETTES[mode] ?? PALETTES.light,
  typography: {
    fontFamily: '"Roboto", "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: 'var(--color-bg-primary)',
          color: 'var(--color-text-secondary)',
        },
      },
    },
  },
});
