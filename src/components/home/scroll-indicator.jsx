import Box from '@mui/material/Box';
import { keyframes } from '@mui/material/styles';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import { scrollToId } from '../../utils/scroll-to-id.js';

const wheel = keyframes`
  0% { opacity: 0; transform: translate(-50%, 0); }
  30% { opacity: 1; }
  100% { opacity: 0; transform: translate(-50%, 10px); }
`;

const nudge = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(5px); }
`;

/**
 * ScrollIndicator 컴포넌트
 *
 * 안내 문구, 마우스 휠 모양, 아래 화살표로 스크롤을 유도합니다. 누르면 targetId 요소로 이동합니다.
 * 애니메이션은 몇 번만 반복하고 멈춥니다. (동작 줄이기 설정 시 없음)
 *
 * Props:
 * @param {string} targetId - 스크롤할 요소의 id [Required]
 * @param {string} text - 아이콘 위에 보여줄 안내 문구 [Optional, 기본값: 'SCROLL']
 * @param {string} label - 스크린리더용 설명 [Optional, 기본값: '다음 섹션으로 이동']
 *
 * Example usage:
 * <ScrollIndicator targetId="about" />
 */
function ScrollIndicator({ targetId, text = 'SCROLL', label = '다음 섹션으로 이동' }) {
  return (
    <Box
      component="a"
      href={ `#${targetId}` }
      onClick={ scrollToId(targetId) }
      aria-label={ label }
      sx={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 0.5,
        color: 'rgba(255, 255, 255, 0.7)',
        textDecoration: 'none',
        transition: 'color 0.2s ease',
        '&:hover, &:focus-visible': { color: 'var(--color-primary-light)' },
        '&:focus-visible': { outline: '2px solid #FFFFFF', outlineOffset: 4, borderRadius: 1 },
      }}
    >
      <Box component="span" sx={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em' }}>
        {text}
      </Box>
      <Box sx={{ position: 'relative', width: 22, height: 34, border: '2px solid currentColor', borderRadius: '12px' }}>
        <Box
          sx={{
            position: 'absolute',
            top: 6,
            left: '50%',
            width: 4,
            height: 7,
            borderRadius: 2,
            bgcolor: 'currentColor',
            transform: 'translateX(-50%)',
            animation: `${wheel} 1.6s ease-in-out 2s 4`,
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          }}
        />
      </Box>
      <KeyboardArrowDownIcon
        fontSize="small"
        sx={{
          animation: `${nudge} 1.6s ease-in-out 2s 4`,
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      />
    </Box>
  );
}

export default ScrollIndicator;
