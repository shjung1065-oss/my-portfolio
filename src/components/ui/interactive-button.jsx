import Button from '@mui/material/Button';

import useTouchHover from '../../hooks/use-touch-hover.js';
import { buttonFxSx } from '../../utils/hover-effects.js';

/** 색조별 MUI variant: 주요 행동은 채운 버튼, 보조 행동은 테두리 버튼 */
const TONE_VARIANTS = {
  solid: 'contained',
  navy: 'contained',
  outline: 'outlined',
};

/**
 * InteractiveButton 컴포넌트
 *
 * 사이트 공통 버튼입니다. 아래 버튼 규칙을 한곳에서 지킵니다.
 * - 주요 행동: tone="solid"(연두) 또는 tone="navy"(남색) → 채운 버튼
 * - 보조 행동: tone="outline" → 초록 테두리 버튼
 * - 모양: 모두 알약형, 글자 굵기 700
 * - 효과: 3D 변형 · 그라데이션 흐름 · 리플 · 끝 아이콘(→) 이동 (hover · 키보드 포커스 · 터치 공통)
 * 색 · 모양은 tone 이 정하므로, sx 에는 크기 · 여백 등 배치 관련 값만 넣는 것을 권장합니다.
 * MUI Button 의 다른 props(href, component, to, startIcon, size 등)를 그대로 받습니다.
 *
 * Props:
 * @param {'solid'|'navy'|'outline'} tone - 버튼 색조 [Optional, 기본값: 'solid']
 * @param {object|Array} sx - 추가 스타일 (배치 · 크기) [Optional]
 * @param {node} children - 버튼 내용 [Required]
 *
 * Example usage:
 * <InteractiveButton tone="navy" component={ RouterLink } to="/projects/1">자세히 보기</InteractiveButton>
 * <InteractiveButton tone="outline" endIcon={ <ArrowForwardIcon /> }>더 알아보기</InteractiveButton>
 */
function InteractiveButton({ tone = 'solid', sx, children, ...buttonProps }) {
  const touchProps = useTouchHover();
  const extraSx = Array.isArray(sx) ? sx : [sx];

  return (
    <Button
      variant={ TONE_VARIANTS[tone] }
      disableElevation
      { ...buttonProps }
      { ...touchProps }
      sx={ [...buttonFxSx(tone), ...extraSx] }
    >
      {children}
    </Button>
  );
}

export default InteractiveButton;
