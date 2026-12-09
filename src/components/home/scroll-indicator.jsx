import Box from '@mui/material/Box';
import { keyframes } from '@mui/material/styles';
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded';

import { TOUCH_MEDIA } from '../../hooks/use-device-type.js';
import { scrollToId } from '../../utils/scroll-to-id.js';

/** 화살표가 아래로 빠졌다가 위에서 다시 들어오는 움직임 */
const arrowDrop = keyframes`
  0% { transform: translateY(0); opacity: 1; }
  45% { transform: translateY(120%); opacity: 0; }
  46% { transform: translateY(-120%); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
`;

/**
 * ScrollIndicator 컴포넌트
 *
 * 다음 섹션으로 내려가게 안내하는 작은 글래스모피즘 필(pill) 버튼입니다.
 * 반투명 유리 배경 + 얇은 테두리 안에 안내 문구와 동그란 화살표 칩이 들어갑니다.
 * 누르면 targetId 요소로 부드럽게 스크롤합니다. 터치 화면에서는 높이를 44px 로 키워 누르기 쉽게 합니다.
 * 화살표 애니메이션은 몇 번만 반복하고 멈추며, 마우스를 올리면 한 번 더 움직입니다. (동작 줄이기 설정 시 없음)
 *
 * Props:
 * @param {string} targetId - 스크롤할 요소의 id [Required]
 * @param {string} text - 버튼에 보여줄 안내 문구 [Optional, 기본값: 'SCROLL']
 * @param {string} label - 스크린리더용 설명 [Optional, 기본값: '다음 섹션으로 이동']
 *
 * Example usage:
 * <ScrollIndicator targetId="about" text="더 알아보기" />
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
        alignItems: 'center',
        gap: 1,
        py: 0.5,
        pl: 1.75,
        pr: 0.5,
        borderRadius: 999,
        color: 'rgba(255, 255, 255, 0.85)',
        fontSize: '0.78rem',
        fontWeight: 600,
        letterSpacing: '0.02em',
        textDecoration: 'none',
        bgcolor: 'rgba(255, 255, 255, 0.06)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        transition: 'color 0.25s ease, border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',
        '& .scroll-indicator__arrow svg': {
          animation: `${arrowDrop} 1.4s ease-in-out 2.2s 3`,
        },
        '&:hover, &:focus-visible': {
          color: '#FFFFFF',
          borderColor: 'rgba(163, 209, 106, 0.6)',
          bgcolor: 'rgba(112, 181, 31, 0.12)',
          boxShadow: '0 0 0 4px rgba(112, 181, 31, 0.12), 0 8px 20px rgba(0, 0, 0, 0.25)',
          transform: 'translateY(-2px)',
        },
        '&:hover .scroll-indicator__arrow, &:focus-visible .scroll-indicator__arrow': {
          bgcolor: 'var(--color-primary)',
          color: '#1F2A44',
        },
        '&:hover .scroll-indicator__arrow svg': { animation: `${arrowDrop} 0.6s ease-in-out` },
        '&:focus-visible': { outline: '2px solid #FFFFFF', outlineOffset: 3 },
        [TOUCH_MEDIA]: { minHeight: 44, pl: 2.25, pr: 0.75, fontSize: '0.85rem', '& .scroll-indicator__arrow': { width: 30, height: 30 } },
        '@media (prefers-reduced-motion: reduce)': {
          transition: 'none',
          '&:hover, &:focus-visible': { transform: 'none' },
          '& .scroll-indicator__arrow svg, &:hover .scroll-indicator__arrow svg': { animation: 'none' },
        },
      }}
    >
      {text}
      <Box
        component="span"
        className="scroll-indicator__arrow"
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 24,
          height: 24,
          borderRadius: '50%',
          overflow: 'hidden',
          bgcolor: 'rgba(255, 255, 255, 0.12)',
          transition: 'background-color 0.25s ease, color 0.25s ease',
        }}
      >
        <ArrowDownwardRoundedIcon sx={{ fontSize: 15 }} />
      </Box>
    </Box>
  );
}

export default ScrollIndicator;
