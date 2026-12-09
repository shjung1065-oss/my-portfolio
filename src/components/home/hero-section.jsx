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
import useDeviceType from '../../hooks/use-device-type.js';
import useTypingText from '../../hooks/use-typing-text.js';

const HEADLINE_FONT = '"Black Han Sans", "Pretendard", "Malgun Gothic", sans-serif';
const TEXT_MAIN = '#FFFFFF';
const TEXT_SUB = 'rgba(255, 255, 255, 0.78)';
/** Hero 배경은 모드와 상관없이 남색이므로 남색 전용 강조색 사용 (다크모드 대비 유지) */
const ACCENT = 'var(--color-accent-on-navy)';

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
  '--color-accent-on-navy': '#E4F7D2',
};

/**
 * 기기별 레이아웃 값
 * - 데스크톱(1200px~): 여유로운 여백, 큰 헤드라인(h1 크기), 텍스트 7 : 코드 카드 5
 * - 태블릿(768~1199px): 여백 · 글자 축소, 텍스트 6 : 코드 카드 6
 * - 모바일(~767px): 세로 한 줄 배치(가운데 정렬), 코드 카드 숨김, 헤드라인 h2 크기
 * spacing · padding 은 MUI 간격 단위(1 = 8px)
 */
const HERO_LAYOUT = {
  desktop: {
    minHeight: 600, px: 7, pt: 10, pb: 4, columnSpacing: 5, stackSpacing: 3.25,
    textSize: 7, cardSize: 5,
    headline: '3rem', greeting: '1.2rem', badge: '0.9rem', align: 'left',
  },
  tablet: {
    minHeight: 520, px: 5, pt: 7, pb: 3, columnSpacing: 3, stackSpacing: 2.75,
    textSize: 6, cardSize: 6,
    headline: '2.25rem', greeting: '1.05rem', badge: '0.85rem', align: 'left',
  },
  mobile: {
    minHeight: 540, px: 2.5, pt: 6, pb: 2, columnSpacing: 0, stackSpacing: 2.25,
    textSize: 12, cardSize: 0,
    headline: '2rem', greeting: '1rem', badge: '0.8rem', align: 'center',
  },
};

/**
 * HeroSection 컴포넌트
 *
 * 홈 첫 화면입니다.
 * - 배경: 남색 그라데이션 + 회로 격자 패턴 + CSS 도형 (HeroBackground)
 * - 왼쪽: 소개 배지, 인사, 헤드라인(둘째 줄 타이핑 효과), 주요·보조 CTA, 소셜 링크
 * - 오른쪽: 코드 에디터 모양 자기소개 카드 (모바일에서는 숨김)
 * - 반응형: useDeviceType 으로 모바일 · 태블릿 · 데스크톱을 구분해 HERO_LAYOUT 값을 적용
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
  const { isMobile, isDesktop } = useDeviceType();
  const layout = HERO_LAYOUT[isMobile ? 'mobile' : isDesktop ? 'desktop' : 'tablet'];
  const isCentered = layout.align === 'center';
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
        minHeight: layout.minHeight,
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
          px: layout.px,
          pt: layout.pt,
          pb: layout.pb,
        }}
      >
        <Grid container spacing={ layout.columnSpacing } sx={{ alignItems: 'center', width: '100%' }}>
          <Grid size={ layout.textSize }>
            <Stack
              spacing={ layout.stackSpacing }
              sx={{ alignItems: isCentered ? 'center' : 'flex-start', textAlign: layout.align }}
            >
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
                  fontSize: layout.badge,
                  fontWeight: 700,
                  ...fadeUpStyle(0),
                }}
              >
                <Box component="span" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'var(--color-primary)' }} />
                소통하는 프론트엔드 개발자
              </Box>

              {/* 이름 */}
              <Typography sx={{ color: TEXT_SUB, fontSize: layout.greeting, lineHeight: 1.5, fontWeight: 500, ...fadeUpStyle(0.15) }}>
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
                  fontSize: layout.headline,
                  lineHeight: isMobile ? 1.3 : 1.2,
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
              <Box sx={{ pt: isMobile ? 0.5 : 1, width: isMobile ? '100%' : 'auto', display: 'flex', justifyContent: isCentered ? 'center' : 'flex-start' }}>
                <HeroCtaGroup delay={ actionDelay } isStacked={ isMobile } />
              </Box>

              {/* 소셜 링크 */}
              <HeroSocialLinks delay={ actionDelay + 0.4 } />
            </Stack>
          </Grid>

          {!isMobile && (
            <Grid size={ layout.cardSize }>
              <HeroCodeCard delay={ 0.6 } />
            </Grid>
          )}
        </Grid>
      </Container>

      <Box sx={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center', pb: isMobile ? 2 : 3 }}>
        <ScrollIndicator targetId="about" text="더 알아보기" label="About Me 섹션으로 이동" />
      </Box>
    </Box>
  );
}

export default HeroSection;
