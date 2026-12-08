import Box from '@mui/material/Box';
import { keyframes } from '@mui/material/styles';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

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
 * 마우스 휠 모양과 아래 화살표로 스크롤을 유도합니다. 누르면 targetId 요소로 이동합니다.
 * 애니메이션은 몇 번만 반복하고 멈춥니다. (동작 줄이기 설정 시 없음)
 *
 * Props:
 * @param {string} targetId - 스크롤할 요소의 id [Required]
 * @param {string} label - 스크린리더용 설명 [Optional, 기본값: '다음 섹션으로 이동']
 *
 * Example usage:
 * <ScrollIndicator targetId="about" />
 */
function ScrollIndicator({ targetId, label = '다음 섹션으로 이동' }) {
  const handleClick = (event) => {
    const target = document.getElementById(targetId);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <Box
      component="a"
      href={ `#${targetId}` }
      onClick={ handleClick }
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
