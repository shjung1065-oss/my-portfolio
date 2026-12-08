import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { keyframes } from '@mui/material/styles';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import HeroBackground from './hero-background.jsx';
import HeroCodeCard from './hero-code-card.jsx';
import ScrollIndicator from './scroll-indicator.jsx';
import SpeechBubbleButton from '../ui/speech-bubble-button.jsx';
import useTypingText from '../../hooks/use-typing-text.js';

const HEADLINE_FONT = '"Black Han Sans", "Pretendard", "Malgun Gothic", sans-serif';
const TEXT_MAIN = '#FFFFFF';
const TEXT_SUB = 'rgba(255, 255, 255, 0.78)';
const ACCENT = 'var(--color-primary-light)';

const HEADLINE_FIRST = '성도의 불편을 듣고,';
const HEADLINE_TYPED = '화면으로 답합니다';
const TYPING_START_MS = 800;
const TYPING_SPEED_MS = 90;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`;

const caretBlink = keyframes`
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
`;

/** 순서대로 떠오르는 등장 애니메이션 ('동작 줄이기' 설정 시 끔) */
const fadeUpStyle = (delay) => ({
  opacity: 0,
  animation: `${fadeUp} 0.6s ease-out ${delay}s forwards`,
  '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1 },
});

/**
 * HeroSection 컴포넌트
 *
 * 홈 첫 화면입니다.
 * - 배경: 남색 그라데이션 + 회로 격자 패턴 + CSS 도형 (HeroBackground)
 * - 왼쪽: 소개 배지, 헤드라인(둘째 줄 타이핑 효과), 서브 문장, 말풍선 about me 버튼, 프로젝트 보기 버튼
 * - 오른쪽: 코드 에디터 모양 자기소개 카드 (모바일에서는 숨김)
 * - 아래: 스크롤 유도 아이콘 (About Me 섹션으로 이동)
 *
 * Props:
 * @param {string} id - 섹션 앵커 id [Optional, 기본값: 'hero']
 *
 * Example usage:
 * <HeroSection />
 */
function HeroSection({ id = 'hero' }) {
  const isReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const { typedText, isDone } = useTypingText(HEADLINE_TYPED, {
    speed: TYPING_SPEED_MS,
    startDelay: TYPING_START_MS,
    isDisabled: isReducedMotion,
  });

  /** 타이핑이 끝난 뒤 서브 문장 → 버튼 순서로 등장 */
  const typingEnd = (TYPING_START_MS + HEADLINE_TYPED.length * TYPING_SPEED_MS) / 1000;
  const subDelay = typingEnd + 0.1;
  const actionDelay = subDelay + 0.3;

  return (
    <Box
      component="section"
      id={ id }
      aria-labelledby={ `${id}-title` }
      sx={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 3,
        color: TEXT_MAIN,
        minHeight: { xs: 560, md: 540 },
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <HeroBackground />

      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 1,
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          px: { xs: 3, md: 6 },
          pt: { xs: 6, md: 8 },
          pb: { xs: 3, md: 4 },
        }}
      >
        <Grid container spacing={{ xs: 5, md: 4 }} sx={{ alignItems: 'center', width: '100%' }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Stack spacing={{ xs: 2.5, md: 3 }} sx={{ alignItems: { xs: 'center', md: 'flex-start' }, textAlign: { xs: 'center', md: 'left' } }}>
              {/* 소개 배지 */}
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 10,
                  border: '1px solid rgba(163, 209, 106, 0.4)',
                  bgcolor: 'rgba(112, 181, 31, 0.12)',
                  color: ACCENT,
                  fontSize: { xs: '0.8rem', md: '0.875rem' },
                  fontWeight: 700,
                  ...fadeUpStyle(0),
                }}
              >
                <Box component="span" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'var(--color-primary)' }} />
                소통하는 프론트엔드 개발자
              </Box>

              {/* 이름 */}
              <Typography sx={{ color: TEXT_SUB, fontSize: { xs: '1rem', md: '1.15rem' }, fontWeight: 500, ...fadeUpStyle(0.15) }}>
                안녕하세요, <Box component="strong" sx={{ color: TEXT_MAIN }}>정세희</Box>입니다.
              </Typography>

              {/* 헤드라인: 스크린리더는 전체 문장을 한 번에 읽습니다 */}
              <Typography
                component="h1"
                id={ `${id}-title` }
                sx={{
                  m: 0,
                  fontFamily: HEADLINE_FONT,
                  fontWeight: 400,
                  fontSize: { xs: '2rem', sm: '2.6rem', md: '2.8rem' },
                  lineHeight: 1.2,
                  letterSpacing: '0.01em',
                  wordBreak: 'keep-all',
                }}
              >
                <Box component="span" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
                  {`${HEADLINE_FIRST} ${HEADLINE_TYPED}`}
                </Box>
                <Box component="span" aria-hidden="true" sx={{ display: 'block', ...fadeUpStyle(0.3) }}>
                  {HEADLINE_FIRST}
                </Box>
                <Box component="span" aria-hidden="true" sx={{ display: 'block', minHeight: '1.2em', color: ACCENT }}>
                  {typedText}
                  <Box
                    component="span"
                    sx={{
                      display: 'inline-block',
                      width: '0.08em',
                      height: '0.9em',
                      ml: '0.08em',
                      verticalAlign: '-0.05em',
                      bgcolor: ACCENT,
                      animation: isDone
                        ? `${caretBlink} 1s step-end 3 forwards`
                        : `${caretBlink} 1s step-end infinite`,
                      '@media (prefers-reduced-motion: reduce)': { display: 'none' },
                    }}
                  />
                </Box>
              </Typography>

              {/* 서브 문장 */}
              <Typography
                sx={{
                  maxWidth: 480,
                  color: TEXT_SUB,
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  lineHeight: 1.6,
                  wordBreak: 'keep-all',
                  ...fadeUpStyle(subDelay),
                }}
              >
                어린이부터 어르신까지 누구나 쉽게 쓰는 화면을 React로 만듭니다.
                의견을 직접 듣고 빠르게 반영하는 것이 제 방식입니다.
              </Typography>

              {/* 버튼 */}
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={ 2 }
                sx={{ alignItems: 'center', pt: 1, ...fadeUpStyle(actionDelay) }}
              >
                <SpeechBubbleButton label="about me" targetId="about" delay={ actionDelay + 0.2 } />
                <Button
                  component={ RouterLink }
                  to="/projects"
                  variant="outlined"
                  endIcon={ <ArrowForwardIcon /> }
                  sx={{
                    px: 2.5,
                    py: 1.1,
                    borderRadius: '24px',
                    fontWeight: 700,
                    color: TEXT_MAIN,
                    borderColor: 'rgba(255, 255, 255, 0.4)',
                    transition: 'transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease',
                    '& .MuiButton-endIcon': { transition: 'transform 0.2s ease' },
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      borderColor: ACCENT,
                      bgcolor: 'rgba(163, 209, 106, 0.1)',
                    },
                    '&:hover .MuiButton-endIcon': { transform: 'translateX(4px)' },
                  }}
                >
                  프로젝트 보기
                </Button>
              </Stack>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }} sx={{ display: { xs: 'none', sm: 'block' } }}>
            <HeroCodeCard delay={ 0.6 } />
          </Grid>
        </Grid>
      </Container>

      <Box sx={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center', pb: { xs: 2.5, md: 3 } }}>
        <ScrollIndicator targetId="about" label="About Me 섹션으로 이동" />
      </Box>
    </Box>
  );
}

export default HeroSection;
