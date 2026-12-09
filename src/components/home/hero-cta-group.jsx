import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { keyframes } from '@mui/material/styles';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ForumOutlinedIcon from '@mui/icons-material/ForumOutlined';

import { scrollToId } from '../../utils/scroll-to-id.js';

const NAVY = '#1F2A44';

const popIn = keyframes`
  0% { opacity: 0; transform: scale(0.85); }
  70% { opacity: 1; transform: scale(1.04); }
  100% { opacity: 1; transform: scale(1); }
`;

/** 버튼 위로 빛이 한 번 스쳐 지나가는 효과 */
const shine = keyframes`
  from { background-position: 120% 0; }
  to { background-position: -20% 0; }
`;

/**
 * HeroCtaGroup 컴포넌트
 *
 * Hero 의 행동 유도 버튼 묶음입니다.
 * - 주요 CTA: '프로젝트 보기' (테마 초록 + 말풍선 꼬리, 등장 시 빛이 스침) → #projects 로 스크롤
 * - 보조 CTA: '연락하기' (테두리 버튼) → #contact(방명록 문의)로 스크롤
 *
 * 모바일(isStacked)에서는 버튼을 세로로 쌓고 전체 너비(최대 360px)로, 그 외에는 가로로 나란히 둡니다.
 * 두 버튼 모두 높이 48px 이상으로 터치하기 쉽게 맞췄습니다.
 *
 * Props:
 * @param {number} delay - 등장 애니메이션 시작 지연(초) [Optional, 기본값: 0]
 * @param {boolean} isStacked - 세로 배치 + 전체 너비 여부 (모바일) [Optional, 기본값: false]
 *
 * Example usage:
 * <HeroCtaGroup delay={ 1.1 } isStacked={ isMobile } />
 */
function HeroCtaGroup({ delay = 0, isStacked = false }) {
  /** 세로 배치일 때 버튼 공통 너비 */
  const widthSx = isStacked ? { width: '100%', maxWidth: 360 } : { width: 'auto' };

  return (
    <Stack
      direction={ isStacked ? 'column' : 'row' }
      spacing={ isStacked ? 1.75 : 2 }
      sx={{ alignItems: 'center', width: isStacked ? '100%' : 'auto' }}
    >
      <Button
        href="#projects"
        onClick={ scrollToId('projects') }
        variant="contained"
        size="large"
        disableElevation
        endIcon={ <ArrowForwardIcon /> }
        sx={{
          position: 'relative',
          ...widthSx,
          minHeight: 52,
          px: 3.5,
          py: 1.5,
          borderRadius: '28px',
          fontSize: isStacked ? '1rem' : '1.075rem',
          fontWeight: 800,
          color: NAVY,
          bgcolor: 'var(--color-primary)',
          backgroundImage: 'linear-gradient(110deg, transparent 40%, rgba(255, 255, 255, 0.45) 50%, transparent 60%)',
          backgroundSize: '250% 100%',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: '120% 0',
          opacity: 0,
          animation: `${popIn} 0.5s ease-out ${delay}s forwards, ${shine} 1.2s ease-in-out ${delay + 0.6}s 2`,
          transition: 'transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease',
          /* 말풍선 꼬리 */
          '&::after': {
            content: '""',
            position: 'absolute',
            left: 28,
            bottom: -9,
            borderStyle: 'solid',
            borderWidth: '10px 8px 0 8px',
            borderColor: 'var(--color-primary) transparent transparent transparent',
            transition: 'border-color 0.2s ease',
          },
          '& .MuiButton-endIcon': { transition: 'transform 0.2s ease' },
          '&:hover': {
            bgcolor: 'var(--color-accent-on-navy)',
            boxShadow: '0 10px 24px rgba(112, 181, 31, 0.35)',
          },
          '&:hover::after': { borderTopColor: 'var(--color-accent-on-navy)' },
          '&:hover .MuiButton-endIcon': { transform: 'translateX(4px)' },
          '&:focus-visible': { outline: '3px solid #FFFFFF', outlineOffset: 3 },
          '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1 },
        }}
      >
        프로젝트 보기
      </Button>

      <Button
        href="#contact"
        onClick={ scrollToId('contact') }
        variant="outlined"
        size="large"
        startIcon={ <ForumOutlinedIcon /> }
        sx={{
          ...widthSx,
          minHeight: 48,
          px: 3,
          py: 1.4,
          borderRadius: '28px',
          fontSize: isStacked ? '0.95rem' : '1rem',
          fontWeight: 700,
          color: '#FFFFFF',
          borderColor: 'rgba(255, 255, 255, 0.4)',
          opacity: 0,
          animation: `${popIn} 0.5s ease-out ${delay + 0.15}s forwards`,
          transition: 'border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease',
          '&:hover': {
            borderColor: 'var(--color-accent-on-navy)',
            color: 'var(--color-accent-on-navy)',
            bgcolor: 'rgba(163, 209, 106, 0.08)',
          },
          '&:focus-visible': { outline: '3px solid #FFFFFF', outlineOffset: 3 },
          '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1 },
        }}
      >
        연락하기
      </Button>
    </Stack>
  );
}

export default HeroCtaGroup;
