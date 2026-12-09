import { useId } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Tooltip from '@mui/material/Tooltip';

import useThemeMode from '../../hooks/use-theme-mode.js';

/** 해 빛줄기 8개의 [x1, y1, x2, y2] (24 × 24 기준) */
const SUN_RAYS = [
  [12, 1.5, 12, 3.5], [12, 20.5, 12, 22.5], [1.5, 12, 3.5, 12], [20.5, 12, 22.5, 12],
  [4.6, 4.6, 6, 6], [18, 18, 19.4, 19.4], [4.6, 19.4, 6, 18], [18, 6, 19.4, 4.6],
];

const MORPH_EASING = 'cubic-bezier(0.34, 1.56, 0.64, 1)';

/** 트랙(바탕) · 손잡이 크기(px) */
const TRACK_WIDTH = 56;
const TRACK_HEIGHT = 30;
const THUMB_SIZE = 24;
const THUMB_GAP = (TRACK_HEIGHT - THUMB_SIZE) / 2;
const THUMB_TRAVEL = TRACK_WIDTH - THUMB_SIZE - THUMB_GAP * 2;

/**
 * ThemeToggleButton 컴포넌트
 *
 * 라이트 ↔ 다크 모드를 바꾸는 스위치입니다.
 * - 손잡이가 좌우로 미끄러지며, 안의 해 아이콘이 달 아이콘으로 모핑됩니다.
 *   (빛줄기는 돌면서 접히고, 그림자 원이 들어와 해를 초승달로 깎아냄)
 * - 다크 모드에서는 트랙이 밤하늘로 바뀌고 별이 나타납니다.
 * - role="switch" + aria-checked 로 스크린리더에 켜짐/꺼짐 상태를 알려주고,
 *   Enter · Space 키로도 바꿀 수 있습니다. 터치 영역은 44px 이상입니다.
 *
 * Props: 없음
 *
 * Example usage:
 * <ThemeToggleButton />
 */
function ThemeToggleButton() {
  const { isDark, toggleTheme } = useThemeMode();
  const maskId = `theme-toggle-mask-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const label = isDark ? '라이트 모드로 전환' : '다크 모드로 전환';

  return (
    <Tooltip title={ label } arrow>
      <ButtonBase
        role="switch"
        aria-checked={ isDark }
        aria-label="다크 모드"
        onClick={ toggleTheme }
        sx={{
          width: TRACK_WIDTH + 8,
          height: 44,
          borderRadius: `${TRACK_HEIGHT}px`,
          '&.Mui-focusVisible .theme-toggle__track': { outline: '2px solid var(--color-primary)', outlineOffset: 2 },
          '@media (hover: hover)': {
            '&:hover .theme-toggle__thumb': { boxShadow: '0 0 0 4px rgba(255, 255, 255, 0.15), 0 2px 6px rgba(0, 0, 0, 0.3)' },
          },
          '@media (prefers-reduced-motion: reduce)': {
            '& *': { transition: 'none !important' },
          },
        }}
      >
        <Box
          component="span"
          className="theme-toggle__track"
          aria-hidden="true"
          sx={{
            position: 'relative',
            display: 'block',
            width: TRACK_WIDTH,
            height: TRACK_HEIGHT,
            borderRadius: `${TRACK_HEIGHT}px`,
            overflow: 'hidden',
            bgcolor: isDark ? '#0E1525' : '#8EC9EE',
            boxShadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.25)',
            transition: 'background-color 0.5s ease',
            /* 다크 모드의 별 */
            '&::before': {
              content: '""',
              position: 'absolute',
              inset: 0,
              backgroundImage: [
                'radial-gradient(1.2px 1.2px at 12px 9px, #FFFFFF 50%, transparent 51%)',
                'radial-gradient(1px 1px at 20px 20px, #FFFFFF 50%, transparent 51%)',
                'radial-gradient(1.4px 1.4px at 8px 19px, #FFFFFF 50%, transparent 51%)',
                'radial-gradient(1px 1px at 25px 11px, #FFFFFF 50%, transparent 51%)',
              ].join(', '),
              opacity: isDark ? 0.9 : 0,
              transform: isDark ? 'translateY(0)' : 'translateY(6px)',
              transition: 'opacity 0.5s ease, transform 0.5s ease',
            },
          }}
        >
          <Box
            component="span"
            className="theme-toggle__thumb"
            sx={{
              position: 'absolute',
              top: THUMB_GAP,
              left: THUMB_GAP,
              width: THUMB_SIZE,
              height: THUMB_SIZE,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '50%',
              bgcolor: isDark ? '#2B3A5C' : '#FFFFFF',
              color: isDark ? '#E8EDF7' : '#F5A623',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.3)',
              transform: isDark ? `translateX(${THUMB_TRAVEL}px)` : 'translateX(0)',
              willChange: 'transform',
              transition: `transform 0.5s ${MORPH_EASING}, background-color 0.5s ease, color 0.5s ease, box-shadow 0.2s ease`,
            }}
          >
            <Box component="svg" viewBox="0 0 24 24" sx={{ width: 18, height: 18, overflow: 'visible' }}>
              <mask id={ maskId }>
                <rect x="-4" y="-4" width="32" height="32" fill="#FFFFFF" />
                {/* 달 모양을 깎아내는 그림자 원: 라이트에서는 바깥에 대기 */}
                <Box
                  component="circle"
                  cx="24"
                  cy="2"
                  r="7"
                  fill="#000000"
                  sx={{
                    transform: isDark ? 'translate(-5px, 3px)' : 'translate(0, 0)',
                    transition: `transform 0.5s ${MORPH_EASING}`,
                  }}
                />
              </mask>
              {/* 해의 몸통 → 달 (마스크는 변형되지 않는 그룹에 걸어 좌표가 흔들리지 않게 함) */}
              <g mask={ `url(#${maskId})` }>
                <Box
                  component="circle"
                  cx="12"
                  cy="12"
                  r="5"
                  fill="currentColor"
                  sx={{
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                    transform: isDark ? 'scale(1.7)' : 'scale(1)',
                    transition: `transform 0.5s ${MORPH_EASING}`,
                  }}
                />
              </g>
              {/* 빛줄기 */}
              <Box
                component="g"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                sx={{
                  transformBox: 'fill-box',
                  transformOrigin: 'center',
                  transform: isDark ? 'rotate(90deg) scale(0)' : 'rotate(0deg) scale(1)',
                  opacity: isDark ? 0 : 1,
                  transition: 'transform 0.45s ease, opacity 0.3s ease',
                }}
              >
                {SUN_RAYS.map(([x1, y1, x2, y2]) => (
                  <line key={ `${x1}-${y1}` } x1={ x1 } y1={ y1 } x2={ x2 } y2={ y2 } />
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </ButtonBase>
    </Tooltip>
  );
}

export default ThemeToggleButton;
