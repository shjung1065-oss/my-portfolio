import Box from '@mui/material/Box';
import { keyframes } from '@mui/material/styles';

const shapeIn = keyframes`
  from { opacity: 0; transform: scale(0.85); }
  to { opacity: 1; transform: scale(1); }
`;

/** 도형 공통: 등장 애니메이션 (동작 줄이기 설정 시 끔) */
const shapeBase = (delay) => ({
  position: 'absolute',
  pointerEvents: 'none',
  opacity: 0,
  animation: `${shapeIn} 1s ease-out ${delay}s forwards`,
  '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1 },
});

/**
 * HeroBackground 컴포넌트
 *
 * Hero 뒤에 깔리는 장식용 배경입니다. (스크린리더에서 숨김)
 * - 남색 → 짙은 청록 그라데이션
 * - 회로 기판 같은 격자 패턴 (가장자리로 갈수록 흐려짐)
 * - 테마 초록색(primary) 빛 번짐과 CSS 기하학 도형(원, 링, 마름모, 점)
 *
 * Props: 없음
 *
 * Example usage:
 * <HeroBackground />
 */
function HeroBackground() {
  return (
    <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
      {/* 그라데이션 */}
      <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #1F2A44 0%, #18223A 55%, #12352E 100%)' }} />

      {/* 회로 격자 패턴 */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: [
            'linear-gradient(rgba(163, 209, 106, 0.08) 1px, transparent 1px)',
            'linear-gradient(90deg, rgba(163, 209, 106, 0.08) 1px, transparent 1px)',
            'radial-gradient(rgba(163, 209, 106, 0.35) 1.5px, transparent 1.5px)',
          ].join(', '),
          backgroundSize: '32px 32px, 32px 32px, 64px 64px',
          backgroundPosition: '0 0, 0 0, 0 0',
          maskImage: 'radial-gradient(ellipse at 70% 40%, #000 20%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 70% 40%, #000 20%, transparent 75%)',
        }}
      />

      {/* 초록 빛 번짐 */}
      <Box
        sx={{
          ...shapeBase(0),
          top: { xs: '-30%', md: '-25%' },
          right: { xs: '-40%', md: '-10%' },
          width: { xs: 360, md: 480 },
          height: { xs: 360, md: 480 },
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(112, 181, 31, 0.35) 0%, rgba(112, 181, 31, 0) 70%)',
        }}
      />

      {/* 링 */}
      <Box
        sx={{
          ...shapeBase(0.3),
          bottom: { xs: -120, md: -140 },
          left: { xs: -100, md: -110 },
          width: { xs: 160, md: 220 },
          height: { xs: 160, md: 220 },
          borderRadius: '50%',
          border: '2px solid rgba(163, 209, 106, 0.25)',
        }}
      />

      {/* 마름모 */}
      <Box
        sx={{
          ...shapeBase(0.5),
          top: { xs: 24, md: 32 },
          right: { xs: 28, md: '6%' },
          width: { xs: 20, md: 28 },
          height: { xs: 20, md: 28 },
          border: '2px solid rgba(255, 255, 255, 0.25)',
          rotate: '45deg', // transform 은 등장 애니메이션이 쓰므로 별도 rotate 속성 사용
        }}
      />

      {/* 작은 점 */}
      <Box
        sx={{
          ...shapeBase(0.7),
          bottom: { xs: '22%', md: '18%' },
          right: { xs: '10%', md: '6%' },
          width: 10,
          height: 10,
          borderRadius: '50%',
          bgcolor: 'rgba(112, 181, 31, 0.8)',
        }}
      />
    </Box>
  );
}

export default HeroBackground;
