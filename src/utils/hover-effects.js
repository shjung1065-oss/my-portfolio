/**
 * 호버 인터랙션 공통 스타일
 *
 * 하나의 효과를 세 가지 상태에 똑같이 적용합니다.
 * 1. 마우스 hover  → 마우스가 있는 기기에서만 (@media (hover: hover)), 터치 후 hover 가 남는 문제 방지
 * 2. 키보드 focus  → 기본 ':focus-visible', MUI 버튼은 '.Mui-focusVisible'
 * 3. 터치          → hooks/use-touch-hover.js 가 붙이는 [data-touched="true"]
 *
 * 모든 효과는 transform · opacity · filter · box-shadow 만 바꿔 레이아웃을 다시 계산하지 않습니다.
 */

export const HOVER_MEDIA = '@media (hover: hover)';
export const REDUCED_MOTION_MEDIA = '@media (prefers-reduced-motion: reduce)';

/** 부드럽게 튀어 오르는 느낌의 곡선 */
export const SPRING_EASING = 'cubic-bezier(0.2, 0.8, 0.2, 1)';

/**
 * hover · focus · touch 세 상태에 같은 스타일을 적용하는 sx 객체를 만듭니다.
 *
 * @param {object} targets - { 자식선택자: 스타일 } 형태. 요소 자신은 '' 키를 씀
 * @param {string} focusSelector - 포커스 상태 선택자 [기본값: '&:focus-visible']
 * @returns {object} sx 객체 (sx 배열에 넣어 다른 스타일과 함께 쓰기)
 *
 * Example usage:
 * sx={[baseSx, interactiveSx({ '': { transform: 'translateY(-8px)' }, ' .card__overlay': { opacity: 1 } })]}
 */
export const interactiveSx = (targets, focusSelector = '&:focus-visible') => {
  const hoverRules = {};
  const otherRules = {};

  Object.entries(targets).forEach(([target, style]) => {
    hoverRules[`&:hover${target}`] = style;
    otherRules[`${focusSelector}${target}`] = style;
    otherRules[`&[data-touched="true"]${target}`] = style;
  });

  return { [HOVER_MEDIA]: hoverRules, ...otherRules };
};

/** 버튼 색조별 그라데이션 (background-position 을 옮겨 색이 흐르듯 바뀜) */
const BUTTON_GRADIENTS = {
  solid: 'linear-gradient(120deg, var(--color-button-primary) 0%, var(--color-button-primary) 45%, var(--color-button-hover) 75%, var(--color-secondary) 100%)',
  navy: 'linear-gradient(120deg, var(--color-navy) 0%, var(--color-navy) 45%, var(--color-accent) 75%, var(--color-secondary) 100%)',
  outline: 'linear-gradient(120deg, transparent 0%, transparent 50%, rgba(112, 181, 31, 0.12) 80%, rgba(112, 181, 31, 0.22) 100%)',
};

const BUTTON_SHADOWS = {
  solid: '0 10px 20px -6px rgba(79, 138, 18, 0.55)',
  navy: '0 10px 20px -6px rgba(31, 42, 68, 0.5)',
  outline: '0 8px 16px -6px rgba(0, 0, 0, 0.2)',
};

/**
 * 버튼 색조별 기본 색상 (버튼 규칙)
 * - solid · navy: 주요 행동 (contained)
 * - outline: 보조 행동 (outlined, 초록 테두리)
 */
const BUTTON_COLORS = {
  solid: { color: 'var(--color-on-primary)', bgcolor: 'var(--color-button-primary)' },
  navy: { color: 'var(--color-on-navy)', bgcolor: 'var(--color-navy)' },
  outline: { color: 'var(--color-secondary)', borderColor: 'var(--color-secondary)' },
};

/** 버튼 공통 모양: 알약형 */
export const BUTTON_RADIUS = '999px';

/** 3D: 아래쪽이 앞으로 기울며 떠오름 / 누르면 반대로 눌림 */
const BUTTON_LIFTED = 'perspective(600px) rotateX(12deg) translateY(-3px)';
const BUTTON_PRESSED = 'perspective(600px) rotateX(-6deg) translateY(1px) scale(0.97)';

/**
 * 버튼 이펙트 sx: 알약형 모양 + 색조별 색상 + 3D 변형 + 그라데이션 흐름 + 리플 + 아이콘 이동
 * (리플은 MUI 기본 TouchRipple 을 사용하고 색 · 진하기만 조정)
 *
 * @param {'solid'|'navy'|'outline'} tone - 버튼 색조 [기본값: 'solid']
 * @returns {object[]} sx 배열
 */
export const buttonFxSx = (tone = 'solid') => [
  {
    ...BUTTON_COLORS[tone],
    borderRadius: BUTTON_RADIUS,
    fontWeight: 700,
    '&:hover': { ...BUTTON_COLORS[tone], bgcolor: BUTTON_COLORS[tone].bgcolor ?? 'transparent' },
    '& .MuiButton-endIcon': { transition: `transform 0.3s ${SPRING_EASING}` },
    backgroundImage: BUTTON_GRADIENTS[tone],
    backgroundSize: '250% 100%',
    backgroundPosition: '0% 50%',
    transformOrigin: '50% 100%',
    willChange: 'transform',
    transition: `transform 0.3s ${SPRING_EASING}, box-shadow 0.3s ease, background-position 0.6s ease, color 0.2s ease, border-color 0.2s ease`,
    '& .MuiTouchRipple-child': { bgcolor: tone === 'outline' ? 'var(--color-primary)' : '#FFFFFF' },
    '& .MuiTouchRipple-rippleVisible': { opacity: tone === 'outline' ? 0.25 : 0.4 },
  },
  interactiveSx({
    '': { transform: BUTTON_LIFTED, boxShadow: BUTTON_SHADOWS[tone], backgroundPosition: '100% 50%' },
    ' .MuiButton-endIcon': { transform: 'translateX(4px)' },
  }, '&.Mui-focusVisible'),
  {
    '&:active': { transform: BUTTON_PRESSED, boxShadow: 'none', transitionDuration: '0.1s' },
    /* 비활성: 그라데이션 · 효과 없이 흐린 회색 */
    '&.Mui-disabled': {
      backgroundImage: 'none',
      bgcolor: tone === 'outline' ? 'transparent' : 'var(--color-bg-secondary)',
      color: 'var(--color-text-muted)',
      borderColor: 'var(--color-border)',
      boxShadow: 'none',
      transform: 'none',
    },
    [REDUCED_MOTION_MEDIA]: { '&&': { transform: 'none' } },
  },
];
