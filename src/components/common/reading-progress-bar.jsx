import { useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';

import useScrollProgress from '../../hooks/use-scroll-progress.js';

/**
 * ReadingProgressBar 컴포넌트
 *
 * 화면 맨 위에 고정된 얇은 진행률 바입니다. 헤더가 숨겨져도 항상 보입니다.
 * width 대신 transform: scaleX 로 길이를 바꿔 레이아웃 계산 없이 GPU 로 그립니다.
 *
 * Props: 없음
 *
 * Example usage:
 * <ReadingProgressBar />
 */
function ReadingProgressBar() {
  const { pathname } = useLocation();
  const progress = useScrollProgress([pathname]);

  return (
    <Box
      role="progressbar"
      aria-label="페이지 읽기 진행률"
      aria-valuemin={ 0 }
      aria-valuemax={ 100 }
      aria-valuenow={ Math.round(progress * 100) }
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        zIndex: (theme) => theme.zIndex.appBar + 1,
        pointerEvents: 'none',
      }}
    >
      <Box
        sx={{
          height: '100%',
          bgcolor: 'var(--color-primary)',
          transformOrigin: '0 50%',
          transition: 'transform 0.1s linear',
          willChange: 'transform',
        }}
        style={{ transform: `scaleX(${progress})` }}
      />
    </Box>
  );
}

export default ReadingProgressBar;
