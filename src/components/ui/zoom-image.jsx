import Box from '@mui/material/Box';

import useTouchHover from '../../hooks/use-touch-hover.js';
import { interactiveSx, REDUCED_MOTION_MEDIA } from '../../utils/hover-effects.js';

/** 마우스 · 키보드 포커스 · 터치 때 이미지 확대 + 채도 강조 */
const zoomSx = interactiveSx({
  ' .zoom-image__img': { transform: 'scale(1.08)', filter: 'saturate(1.2)' },
});

/**
 * ZoomImage 컴포넌트
 *
 * 마우스를 올리거나, 키보드로 포커스하거나, 터치하면 이미지가 부드럽게 확대되는 이미지입니다.
 * - 바깥 틀(overflow: hidden)이 확대된 이미지가 밖으로 넘치지 않게 잘라 줍니다.
 * - transform 과 will-change 로 확대해 성능 부담이 적습니다.
 * - 움직임 줄이기(prefers-reduced-motion) 설정 시 애니메이션 없이 바로 바뀝니다.
 *
 * Props:
 * @param {string} src - 이미지 주소 (src/assets 에서 import 한 값 권장) [Required]
 * @param {string} alt - 이미지 내용을 설명하는 대체 텍스트 [Required]
 * @param {string} aspectRatio - 이미지 틀 비율 [Optional, 기본값: '16 / 9']
 * @param {boolean} isFocusable - 키보드 Tab 으로 포커스 가능 여부 (링크 안에 넣을 땐 false) [Optional, 기본값: true]
 * @param {object} sx - 바깥 틀에 추가할 스타일 [Optional]
 *
 * Example usage:
 * import bakingImg from '../../assets/baking.webp';
 * <ZoomImage src={ bakingImg } alt="직접 만든 식빵" />
 * <ZoomImage src={ bakingImg } alt="직접 만든 식빵" aspectRatio="1 / 1" sx={{ maxWidth: 320 }} />
 */
function ZoomImage({ src, alt, aspectRatio = '16 / 9', isFocusable = true, sx }) {
  const touchProps = useTouchHover();

  return (
    <Box
      { ...touchProps }
      className="zoom-image"
      tabIndex={ isFocusable ? 0 : undefined }
      sx={ [
        {
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 2,
          aspectRatio,
          bgcolor: 'var(--color-bg-secondary)',
        },
        zoomSx,
        ...(Array.isArray(sx) ? sx : [sx]),
      ] }
    >
      <Box
        component="img"
        className="zoom-image__img"
        src={ src }
        alt={ alt }
        loading="lazy"
        decoding="async"
        sx={{
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transition: 'transform 0.5s ease, filter 0.5s ease',
          willChange: 'transform',
          [REDUCED_MOTION_MEDIA]: { transition: 'none' },
        }}
      />
    </Box>
  );
}

export default ZoomImage;
