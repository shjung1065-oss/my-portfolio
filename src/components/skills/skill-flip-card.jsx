import { useRef, useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import IconButton from '@mui/material/IconButton';
import AddIcon from '@mui/icons-material/Add';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import SkillLevelBar from './skill-level-bar.jsx';
import InteractiveButton from '../ui/interactive-button.jsx';
import useTouchHover from '../../hooks/use-touch-hover.js';
import { interactiveSx, REDUCED_MOTION_MEDIA } from '../../utils/hover-effects.js';
import { SKILL_ICONS } from '../../utils/skill-icons.js';
import { getSkillStep, SKILL_LEVELS } from '../../utils/skill-tree-data.js';

const FLIP_DURATION = '0.6s';
const FLIP_EASING = 'cubic-bezier(0.4, 0.2, 0.2, 1)';
const CARD_RADIUS = '28px';

/** 앞면 · 뒷면 공통: 같은 칸(grid-area)에 겹쳐 두고, 뒤쪽 면은 보이지 않게 */
const faceSx = {
  gridArea: '1 / 1',
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  borderRadius: CARD_RADIUS,
  border: '1px solid',
  overflow: 'hidden',
  backfaceVisibility: 'hidden',
  WebkitBackfaceVisibility: 'hidden',
  willChange: 'transform',
  transition: `transform ${FLIP_DURATION} ${FLIP_EASING}, border-color 0.25s ease, box-shadow 0.25s ease`,
  [REDUCED_MOTION_MEDIA]: { transition: 'none' },
};

/** 앞면 hover · focus · touch: 테두리 강조 + 그림자, 로고가 돌며 빛남, 클릭 아이콘이 커짐 */
const frontHoverSx = interactiveSx({
  '': {
    borderColor: 'var(--color-primary)',
    boxShadow: '0 16px 32px -12px rgba(31, 42, 68, 0.3)',
  },
  ' .skill-flip__logo': {
    transform: 'rotate(360deg) scale(1.06)',
    boxShadow: '0 0 0 6px rgba(112, 181, 31, 0.18), 0 0 24px 4px rgba(112, 181, 31, 0.45)',
  },
  ' .skill-flip__click': { transform: 'scale(1.12)' },
}, '&.Mui-focusVisible');

/** 오른쪽 아래 동그라미 '누르기' 아이콘 (앞면: + / 뒷면: × 로 45° 회전) */
const clickIconSx = {
  position: 'absolute',
  right: 16,
  bottom: 16,
  width: 44,
  height: 44,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'transform 0.3s ease, background-color 0.2s ease',
};

/**
 * SkillFlipCard 컴포넌트
 *
 * 누르면 Y축으로 뒤집히는 스킬 카드입니다.
 * - 앞면: 학습 단계(STEP) · 큰 로고 · 기술 이름 · 분류 · '누르기' 아이콘
 * - 뒷면: 숙련도 · 할 수 있는 일 · 사용 프로젝트 수 · '자세히 보기'(상세 팝업) · 되돌리기 버튼
 * 보이지 않는 면은 inert 로 막아 키보드 · 스크린리더가 한 면만 읽게 하고,
 * 뒤집은 뒤에는 새로 보이는 면의 버튼으로 포커스를 옮깁니다.
 * isVisible 이 true 가 되면 index 순서대로 아래에서 떠오르며 나타납니다.
 *
 * Props:
 * @param {object} skill - { id, name, category, level, canDo, projectIds } [Required]
 * @param {number} totalProjects - 전체 프로젝트 수 [Required]
 * @param {number} index - 카드 순서 (등장 지연 시간 계산) [Optional, 기본값: 0]
 * @param {boolean} isVisible - 화면에 들어와 나타날지 여부 [Optional, 기본값: true]
 * @param {function} onOpenDetail - '자세히 보기'를 눌렀을 때 실행, skill.id 를 전달 [Required]
 *
 * Example usage:
 * <SkillFlipCard skill={ SKILLS.react } totalProjects={ 2 } index={ 3 } isVisible onOpenDetail={ openDetail } />
 */
function SkillFlipCard({ skill, totalProjects, index = 0, isVisible = true, onOpenDetail }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const frontRef = useRef(null);
  const backButtonRef = useRef(null);
  const touchProps = useTouchHover({ releaseDelay: 600 });
  const Icon = SKILL_ICONS[skill.id];
  const { step } = getSkillStep(skill.id);

  /** 뒤집고, 새로 보이는 면의 버튼으로 포커스 이동 (숨은 면은 inert 라 포커스가 사라지기 때문) */
  const flipTo = (nextIsFlipped) => {
    setIsFlipped(nextIsFlipped);
    requestAnimationFrame(() => (nextIsFlipped ? backButtonRef : frontRef).current?.focus());
  };

  return (
    <Box
      sx={{
        height: '100%',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(32px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
        transitionDelay: `${index * 0.12}s`,
        [REDUCED_MOTION_MEDIA]: { transition: 'none', transform: 'none' },
      }}
    >
      <Box sx={{ display: 'grid', height: '100%', minHeight: { xs: 360, md: 380 }, perspective: '1400px' }}>
        {/* 앞면 */}
        <ButtonBase
          ref={ frontRef }
          onClick={ () => flipTo(true) }
          inert={ isFlipped }
          aria-label={ `${skill.name} 카드 뒤집어서 설명 보기 (STEP ${step}, ${skill.category})` }
          { ...touchProps }
          sx={[
            faceSx,
            {
              justifyContent: 'center',
              gap: 1,
              p: { xs: 3, md: 3.5 },
              bgcolor: 'var(--color-bg-primary)',
              borderColor: 'var(--color-border)',
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              '&.Mui-focusVisible': { outline: '3px solid var(--color-primary)', outlineOffset: 3 },
            },
            frontHoverSx,
          ]}
        >
          <Box
            component="span"
            sx={{
              position: 'absolute',
              top: 18,
              left: 18,
              px: 1.25,
              py: 0.25,
              borderRadius: '999px',
              bgcolor: 'var(--color-bg-secondary)',
              color: 'var(--color-text-muted)',
              fontFamily: '"JetBrains Mono", Consolas, monospace',
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.05em',
            }}
          >
            STEP {step}
          </Box>

          <Box
            component="span"
            className="skill-flip__logo"
            aria-hidden="true"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: { xs: 104, md: 116 },
              height: { xs: 104, md: 116 },
              mb: 1.5,
              borderRadius: '50%',
              bgcolor: 'var(--color-primary-light)',
              color: 'var(--color-text-primary)',
              '& svg': { fontSize: { xs: 60, md: 68 } },
              transition: 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease',
              [REDUCED_MOTION_MEDIA]: { transition: 'none', transform: 'none !important' },
            }}
          >
            {Icon && <Icon />}
          </Box>

          <Box component="span" sx={{ color: 'var(--color-text-primary)', fontSize: { xs: '1.5rem', md: '1.65rem' }, fontWeight: 800, lineHeight: 1.2 }}>
            {skill.name}
          </Box>
          <Box component="span" sx={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', fontWeight: 600 }}>
            {skill.category}
          </Box>

          <Box
            component="span"
            className="skill-flip__click"
            aria-hidden="true"
            sx={{ ...clickIconSx, bgcolor: 'var(--color-navy)', color: 'var(--color-bg-primary)' }}
          >
            <AddIcon />
          </Box>
        </ButtonBase>

        {/* 뒷면 */}
        <Box
          role="group"
          aria-label={ `${skill.name} 설명` }
          inert={ !isFlipped }
          sx={[
            faceSx,
            {
              justifyContent: 'flex-start',
              gap: 1.5,
              p: { xs: 3, md: 3.5 },
              pb: { xs: 3, md: 3.5 },
              textAlign: 'center',
              bgcolor: 'color-mix(in srgb, var(--color-primary) 12%, var(--color-bg-primary))',
              borderColor: 'color-mix(in srgb, var(--color-primary) 45%, var(--color-border))',
              transform: isFlipped ? 'rotateY(0deg)' : 'rotateY(-180deg)',
            },
          ]}
        >
          {/* 구석에 흐리게 깔린 큰 로고 (장식) */}
          <Box
            aria-hidden="true"
            sx={{
              position: 'absolute',
              right: -36,
              bottom: -36,
              zIndex: 0,
              color: 'var(--color-primary)',
              opacity: 0.14,
              lineHeight: 0,
              '& svg': { fontSize: 180 },
            }}
          >
            {Icon && <Icon />}
          </Box>

          <Box sx={{ position: 'relative', zIndex: 1, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5, flex: 1 }}>
            <Box>
              <Box component="h3" sx={{ m: 0, color: 'var(--color-text-primary)', fontSize: { xs: '1.35rem', md: '1.45rem' }, fontWeight: 800, lineHeight: 1.2 }}>
                {skill.name}
              </Box>
              <Box sx={{ mt: 0.5, color: 'var(--color-text-secondary)', fontSize: '0.9rem', fontWeight: 600 }}>
                {SKILL_LEVELS[skill.level]}
              </Box>
            </Box>

            <SkillLevelBar key={ isFlipped ? 'shown' : 'hidden' } level={ skill.level } isCompact />

            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: 0.75, textAlign: 'left' }}>
              {skill.canDo.map((item) => (
                <Box
                  component="li"
                  key={ item }
                  sx={{
                    position: 'relative',
                    pl: 1.75,
                    color: 'var(--color-text-secondary)',
                    fontSize: '0.875rem',
                    lineHeight: 1.55,
                    wordBreak: 'keep-all',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      left: 0,
                      top: '0.6em',
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      bgcolor: 'var(--color-secondary)',
                    },
                  }}
                >
                  {item}
                </Box>
              ))}
            </Box>

            <Box sx={{ mt: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 1, width: '100%', pr: 6 }}>
              <Box component="span" sx={{ color: 'var(--color-text-muted)', fontSize: '0.78rem', fontWeight: 700 }}>
                프로젝트 {skill.projectIds.length} / {totalProjects}
              </Box>
              <InteractiveButton
                tone="navy"
                size="small"
                onClick={ () => onOpenDetail(skill.id) }
                endIcon={ <ArrowForwardIcon fontSize="small" /> }
                aria-haspopup="dialog"
                aria-label={ `${skill.name} 자세히 보기` }
              >
                자세히 보기
              </InteractiveButton>
            </Box>
          </Box>

          <IconButton
            ref={ backButtonRef }
            onClick={ () => flipTo(false) }
            aria-label={ `${skill.name} 카드 앞면으로 돌아가기` }
            sx={{
              ...clickIconSx,
              zIndex: 2,
              bgcolor: 'rgba(31, 42, 68, 0.55)',
              color: '#FFFFFF',
              transform: 'rotate(45deg)',
              '&:hover, &.Mui-focusVisible': { bgcolor: 'rgba(31, 42, 68, 0.8)' },
              '&.Mui-focusVisible': { outline: '3px solid var(--color-primary)', outlineOffset: 2 },
            }}
          >
            <AddIcon />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}

export default SkillFlipCard;
