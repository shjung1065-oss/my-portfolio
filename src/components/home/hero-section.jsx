import { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { keyframes } from '@mui/material/styles';

import HeroBackground from './hero-background.jsx';
import HeroCodeCard from './hero-code-card.jsx';
import HeroColorToggle from './hero-color-toggle.jsx';
import HeroCtaGroup from './hero-cta-group.jsx';
import HeroSocialLinks from './hero-social-links.jsx';
import ScrollIndicator from './scroll-indicator.jsx';
import useTypingText from '../../hooks/use-typing-text.js';

const HEADLINE_FONT = '"Black Han Sans", "Pretendard", "Malgun Gothic", sans-serif';
const TEXT_MAIN = '#FFFFFF';
const TEXT_SUB = 'rgba(255, 255, 255, 0.78)';
const ACCENT = 'var(--color-primary-light)';

const HEADLINE_FIRST = '당신의 불편을 듣고,';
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

/** 밝은 초록 모드: 초록 배경 위에서 잘 보이도록 강조색은 남색, 버튼 등 포인트는 흰색 */
const GREEN_MODE_ACCENT = '#1F2A44';
const GREEN_MODE_VARS = {
  '--color-primary': '#FFFFFF',
  '--color-primary-light': '#E4F7D2',
};

/**
 * HeroSection 컴포넌트
 *
 * 홈 첫 화면입니다.
 * - 배경: 남색 그라데이션 + 회로 격자 패턴 + CSS 도형 (HeroBackground)
 * - 왼쪽: 소개 배지, 인사, 헤드라인(둘째 줄 타이핑 효과), 주요·보조 CTA, 소셜 링크
 * - 오른쪽: 코드 에디터 모양 자기소개 카드 (모바일에서는 숨김)
 * - 아래: 스크롤 유도 아이콘 (About Me 섹션으로 이동)
 * - 오른쪽 아래 초록 점: 누르면 Hero 가 밝은 초록 테마로 바뀜 (다시 누르면 원래 색)
 *
 * Props:
 * @param {string} id - 섹션 앵커 id [Optional, 기본값: 'hero']
 *
 * Example usage:
 * <HeroSection />
 */
function HeroSection({ id = 'hero' }) {
  const isReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [isGreenMode, setIsGreenMode] = useState(false);
  const { typedText, isDone } = useTypingText(HEADLINE_TYPED, {
    speed: TYPING_SPEED_MS,
    startDelay: TYPING_START_MS,
    isDisabled: isReducedMotion,
  });

  /** CTA 는 타이핑이 끝나기 전(약 1초)에 등장시켜 첫 3초 안에 행동을 유도 */
  const actionDelay = 1.1;
  const accent = isGreenMode ? GREEN_MODE_ACCENT : ACCENT;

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
        /* 밝은 초록 모드: Hero 안의 포인트색 변수만 바꿔 버튼 · 링크 hover 색을 흰색 계열로 */
        ...(isGreenMode ? GREEN_MODE_VARS : {}),
      }}
    >
      <HeroBackground isGreen={ isGreenMode } />
      <HeroColorToggle isActive={ isGreenMode } onToggle={ () => setIsGreenMode((prev) => !prev) } />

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
                  color: accent,
                  transition: 'color 0.6s ease',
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
                <Box component="span" aria-hidden="true" sx={{ display: 'block', minHeight: '1.2em', color: accent, transition: 'color 0.6s ease' }}>
                  {typedText}
                  <Box
                    component="span"
                    sx={{
                      display: 'inline-block',
                      width: '0.08em',
                      height: '0.9em',
                      ml: '0.08em',
                      verticalAlign: '-0.05em',
                      bgcolor: accent,
                      animation: isDone
                        ? `${caretBlink} 1s step-end 3 forwards`
                        : `${caretBlink} 1s step-end infinite`,
                      '@media (prefers-reduced-motion: reduce)': { display: 'none' },
                    }}
                  />
                </Box>
              </Typography>

              {/* 행동 유도: 주요·보조 CTA */}
              <Box sx={{ pt: 1, width: { xs: '100%', sm: 'auto' }, display: 'flex', justifyContent: { xs: 'center', md: 'flex-start' } }}>
                <HeroCtaGroup delay={ actionDelay } />
              </Box>

              {/* 소셜 링크 */}
              <HeroSocialLinks delay={ actionDelay + 0.4 } />
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }} sx={{ display: { xs: 'none', sm: 'block' } }}>
            <HeroCodeCard delay={ 0.6 } />
          </Grid>
        </Grid>
      </Container>

      <Box sx={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center', pb: { xs: 2.5, md: 3 } }}>
        <ScrollIndicator targetId="about" text="더 알아보기" label="About Me 섹션으로 이동" />
      </Box>
    </Box>
  );
}

export default HeroSection;
