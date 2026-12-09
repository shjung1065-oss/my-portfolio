import Button from '@mui/material/Button';

import useTouchHover from '../../hooks/use-touch-hover.js';
import { buttonFxSx } from '../../utils/hover-effects.js';

/**
 * InteractiveButton 컴포넌트
 *
 * MUI Button 에 호버 인터랙션을 더한 버튼입니다.
 * - 3D 변형: 마우스를 올리면 앞으로 기울며 떠오르고, 누르면 안쪽으로 눌림
 * - 그라데이션 변화: 배경 그라데이션이 오른쪽으로 흐르며 색이 바뀜
 * - 리플: 누른 위치에서 물결이 퍼짐 (MUI TouchRipple)
 * 키보드 포커스와 터치에도 같은 효과가 나타납니다.
 * MUI Button 의 모든 props(href, component, to, startIcon 등)를 그대로 받습니다.
 *
 * Props:
 * @param {'solid'|'navy'|'outline'} tone - 효과 색조 [Optional, 기본값: 'solid']
 * @param {object|Array} sx - 추가 스타일 (색상 등) [Optional]
 * @param {node} children - 버튼 내용 [Required]
 *
 * Example usage:
 * <InteractiveButton tone="navy" variant="contained" component={ RouterLink } to="/projects/1">자세히 보기</InteractiveButton>
 */
function InteractiveButton({ tone = 'solid', sx, children, ...buttonProps }) {
  const touchProps = useTouchHover();
  const extraSx = Array.isArray(sx) ? sx : [sx];

  return (
    <Button { ...buttonProps } { ...touchProps } sx={ [...buttonFxSx(tone), ...extraSx] }>
      {children}
    </Button>
  );
}

export default InteractiveButton;
