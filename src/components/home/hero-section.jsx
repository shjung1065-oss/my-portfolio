import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { keyframes } from '@mui/material/styles';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import SpeechBubbleButton from '../ui/speech-bubble-button.jsx';

/** Hero 는 라이트/다크 모드와 상관없이 남색 배경으로 고정합니다. */
const HERO_NAVY = '#1F2A44';
const HERO_TEXT = '#FFFFFF';
const HERO_TEXT_MUTED = 'rgba(255, 255, 255, 0.72)';

const HEADLINE_WORDS = ['불편을', '듣고,', '화면으로', '답합니다'];
const WORD_DELAY = 0.12;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`;

const softBlink = keyframes`
  0%, 100% { opacity: 0.4; transform: translateY(0); }
  50% { opacity: 1; transform: translateY(4px); }
`;

/** 순서대로 떠오르는 등장 애니메이션 스타일 ('동작 줄이기' 설정 시 끔) */
const fadeUpStyle = (delay) => ({
  opacity: 0,
  animation: `${fadeUp} 0.6s ease-out ${delay}s forwards`,
  '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1 },
});

/**
 * HeroSection 컴포넌트
 *
 * 홈 첫 화면입니다. 남색 배경에 이름·태그라인, 임팩트형 헤드라인,
 * 스토리형 서브 문장, 말풍선 'about me' 버튼(→ About Me 섹션으로 이동)을 보여줍니다.
 *
 * Props:
 * @param {string} id - 섹션 앵커 id [Optional, 기본값: 'hero']
 *
 * Example usage:
 * <HeroSection />
 */
function HeroSection({ id = 'hero' }) {
  const subDelay = HEADLINE_WORDS.length * WORD_DELAY + 0.4;
  const bubbleDelay = subDelay + 0.4;

  return (
    <Box
      component="section"
      id={ id }
      aria-labelledby={ `${id}-title` }
      sx={{
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: { xs: 440, md: 520 },
        px: { xs: 3, md: 6 },
        py: { xs: 6, md: 8 },
        bgcolor: HERO_NAVY,
        color: HERO_TEXT,
        borderRadius: 3,
        textAlign: 'center',
      }}
    >
      <Typography
        sx={{
          mb: { xs: 2.5, md: 3 },
          color: HERO_TEXT_MUTED,
          fontSize: { xs: '0.95rem', md: '1.05rem' },
          fontWeight: 500,
          letterSpacing: '0.02em',
          ...fadeUpStyle(0),
        }}
      >
        정세희 · 소통하는 프론트엔드 개발자
      </Typography>

      <Typography
        component="h1"
        id={ `${id}-title` }
        sx={{
          mb: { xs: 2.5, md: 3 },
          fontWeight: 800,
          fontSize: { xs: '2.1rem', sm: '2.6rem', md: '3.4rem' },
          lineHeight: 1.25,
          wordBreak: 'keep-all',
        }}
      >
        {HEADLINE_WORDS.map((word, index) => (
          <Box
            key={ word }
            component="span"
            sx={{ display: 'inline-block', mr: '0.3em', '&:last-of-type': { mr: 0 }, ...fadeUpStyle(0.2 + index * WORD_DELAY) }}
          >
            {word}
          </Box>
        ))}
      </Typography>

      <Typography
        sx={{
          maxWidth: 560,
          mb: { xs: 5, md: 6 },
          color: HERO_TEXT_MUTED,
          fontSize: { xs: '1rem', md: '1.15rem' },
          lineHeight: 1.6,
          wordBreak: 'keep-all',
          ...fadeUpStyle(subDelay),
        }}
      >
        성장과 잠재력을 발견하기 위해 개발을 시작했습니다.
        <br />
        먼저 듣고, 직관적이고 단순하며 매력적인 화면으로 답합니다.
      </Typography>

      <SpeechBubbleButton label="about me" targetId="about" delay={ bubbleDelay } />

      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          bottom: { xs: 12, md: 20 },
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          color: HERO_TEXT_MUTED,
          fontSize: '0.75rem',
          letterSpacing: '0.12em',
        }}
      >
        SCROLL
        <KeyboardArrowDownIcon
          sx={{
            animation: `${softBlink} 1.6s ease-in-out 2s 3`,
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          }}
        />
      </Box>
    </Box>
  );
}

export default HeroSection;
