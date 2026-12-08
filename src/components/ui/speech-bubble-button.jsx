import Box from '@mui/material/Box';
import { keyframes } from '@mui/material/styles';

/** 테마 primary(초록) 색을 따르고, 글자는 남색으로 고정해 대비를 확보합니다. */
const BUBBLE_COLOR = 'var(--color-primary)';
const BUBBLE_TEXT = '#1F2A44';

const popIn = keyframes`
  0% { opacity: 0; transform: scale(0.6); }
  70% { opacity: 1; transform: scale(1.06); }
  100% { opacity: 1; transform: scale(1); }
`;

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
`;

/**
 * SpeechBubbleButton 컴포넌트
 *
 * 왼쪽 아래 꼬리가 달린 말풍선 모양의 링크 버튼입니다.
 * 등장할 때 톡 튀어나오고 두 번 통통 튄 뒤 멈춥니다. ('동작 줄이기' 설정 시 애니메이션 없음)
 * 누르면 targetId 요소로 부드럽게 스크롤합니다.
 *
 * Props:
 * @param {string} label - 말풍선에 표시할 텍스트 [Required]
 * @param {string} targetId - 스크롤할 요소의 id [Required]
 * @param {number} delay - 등장 애니메이션 시작 지연(초) [Optional, 기본값: 0]
 *
 * Example usage:
 * <SpeechBubbleButton label="about me" targetId="about" delay={ 1.2 } />
 */
function SpeechBubbleButton({ label, targetId, delay = 0 }) {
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
      sx={{
        position: 'relative',
        display: 'inline-block',
        px: { xs: 3, md: 3.5 },
        py: { xs: 1.25, md: 1.5 },
        borderRadius: '24px',
        bgcolor: BUBBLE_COLOR,
        color: BUBBLE_TEXT,
        fontWeight: 700,
        fontSize: { xs: '1rem', md: '1.125rem' },
        textDecoration: 'none',
        opacity: 0,
        animation: `${popIn} 0.5s ease-out ${delay}s forwards, ${bounce} 0.8s ease-in-out ${delay + 0.6}s 2`,
        transition: 'box-shadow 0.2s ease, filter 0.2s ease',
        '&::after': {
          content: '""',
          position: 'absolute',
          left: 24,
          bottom: -10,
          borderStyle: 'solid',
          borderWidth: '10px 8px 0 8px',
          borderColor: `${BUBBLE_COLOR} transparent transparent transparent`,
        },
        '&:hover': { filter: 'brightness(1.05)', boxShadow: '0 6px 16px rgba(0, 0, 0, 0.25)' },
        '&:focus-visible': { outline: '3px solid #FFFFFF', outlineOffset: 3 },
        '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1 },
      }}
    >
      {label}
    </Box>
  );
}

export default SpeechBubbleButton;
