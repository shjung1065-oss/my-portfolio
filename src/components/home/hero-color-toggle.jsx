import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Tooltip from '@mui/material/Tooltip';
import { keyframes } from '@mui/material/styles';

import { MOBILE_MEDIA, TOUCH_MEDIA } from '../../hooks/use-device-type.js';

const dotIn = keyframes`
  from { opacity: 0; transform: scale(0.85); }
  to { opacity: 1; transform: scale(1); }
`;

/** 누를 수 있다는 걸 알려주는 은은한 파동 */
const pulse = keyframes`
  0% { transform: scale(1); opacity: 0.6; }
  100% { transform: scale(2.6); opacity: 0; }
`;

/**
 * HeroColorToggle 컴포넌트
 *
 * Hero 오른쪽 아래의 작은 초록 점 버튼입니다.
 * 누르면 Hero 를 밝은 초록 테마로 바꾸고, 다시 누르면 원래 색으로 돌아옵니다.
 * 초록 배경에서도 보이도록 켜진 상태의 점은 흰색입니다.
 * 점은 10px 이지만 누르기 쉽도록 실제 클릭 영역은 32px(터치 화면 44px) 입니다.
 * 모바일에서는 본문(버튼 · 소셜 링크)과 겹치지 않게 오른쪽 아래 모서리로 옮깁니다.
 *
 * Props:
 * @param {boolean} isActive - 밝은 초록 모드 여부 [Required]
 * @param {function} onToggle - 눌렀을 때 실행 [Required]
 *
 * Example usage:
 * <HeroColorToggle isActive={ isGreenMode } onToggle={ () => setIsGreenMode((prev) => !prev) } />
 */
function HeroColorToggle({ isActive, onToggle }) {
  const dotColor = isActive ? '#FFFFFF' : 'rgba(112, 181, 31, 0.8)';
  const label = isActive ? '원래 색으로 되돌리기' : 'Hero 색을 밝은 초록으로 바꾸기';

  return (
    <Tooltip title={ label } placement="left" arrow>
      <ButtonBase
        onClick={ onToggle }
        aria-pressed={ isActive }
        aria-label={ label }
        sx={{
          position: 'absolute',
          zIndex: 2,
          bottom: { xs: '22%', md: '18%' },
          right: { xs: '10%', md: '6%' },
          /* 10px 점이 예전 위치 그대로 보이도록 32px 영역의 중심을 맞춤 */
          mb: '-11px',
          mr: '-11px',
          width: 32,
          height: 32,
          borderRadius: '50%',
          opacity: 0,
          animation: `${dotIn} 1s ease-out 0.7s forwards`,
          '&.Mui-focusVisible': { outline: '2px solid #A3D16A', outlineOffset: 2 },
          '&:hover .hero-color-toggle__dot': { transform: 'scale(1.4)' },
          /* 터치 화면: 손가락으로 누르기 쉬운 44px 영역 (점 위치는 그대로) */
          [TOUCH_MEDIA]: { width: 44, height: 44, mb: '-17px', mr: '-17px' },
          /* 모바일: 본문과 떨어진 오른쪽 아래 모서리 */
          [MOBILE_MEDIA]: { bottom: 6, right: 6, mb: 0, mr: 0 },
          '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1 },
        }}
      >
        <Box
          component="span"
          className="hero-color-toggle__dot"
          sx={{
            position: 'relative',
            width: 10,
            height: 10,
            borderRadius: '50%',
            bgcolor: dotColor,
            transition: 'transform 0.2s ease, background-color 0.6s ease',
            '&::after': {
              content: '""',
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              bgcolor: dotColor,
              animation: `${pulse} 1.8s ease-out 1.5s infinite`,
            },
            '@media (prefers-reduced-motion: reduce)': { '&::after': { animation: 'none' } },
          }}
        />
      </ButtonBase>
    </Tooltip>
  );
}

export default HeroColorToggle;
