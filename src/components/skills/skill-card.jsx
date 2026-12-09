import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import SkillLevelBar from './skill-level-bar.jsx';
import SkillLogoBadge from './skill-logo-badge.jsx';
import useTouchHover from '../../hooks/use-touch-hover.js';
import { interactiveSx, REDUCED_MOTION_MEDIA } from '../../utils/hover-effects.js';
import { SKILL_ICONS } from '../../utils/skill-icons.js';
import { getSkillStep, SKILL_LEVELS } from '../../utils/skill-tree-data.js';

/** 카드 hover · focus · touch 시: 카드가 떠오르고 로고가 한 바퀴 돌며 빛나고, '자세히 보기' 화살표가 밀려남 */
const cardHoverSx = interactiveSx({
  '': {
    transform: 'translateY(-6px)',
    borderColor: 'var(--color-primary)',
    boxShadow: '0 14px 28px -8px rgba(31, 42, 68, 0.28)',
  },
  ' .skill-logo__icon': {
    transform: 'rotate(360deg) scale(1.12)',
    bgcolor: 'var(--color-primary)',
    boxShadow: '0 0 0 4px rgba(112, 181, 31, 0.18), 0 0 18px 2px rgba(112, 181, 31, 0.55)',
  },
  ' .skill-card__more': { color: 'var(--color-secondary)' },
  ' .skill-card__more-icon': { transform: 'translateX(4px)' },
}, '&.Mui-focusVisible');

/**
 * SkillCard 컴포넌트
 *
 * Skill Tree 카드 하나입니다. 학습 단계(STEP) · 로고 · 기술 이름 · 분류 · 숙련도 바 · 사용 프로젝트 수를 보여줍니다.
 * 누르면 상세 팝업이 열립니다. (aria-haspopup="dialog")
 * 마우스를 올리거나 키보드로 포커스하거나 터치하면 카드가 떠오르고, 로고가 한 바퀴 돌며 빛납니다.
 *
 * Props:
 * @param {object} skill - { id, name, category, level, projectIds } [Required]
 * @param {number} totalProjects - 전체 프로젝트 수 [Required]
 * @param {function} onSelect - 눌렀을 때 실행, skill.id 를 전달 [Required]
 *
 * Example usage:
 * <SkillCard skill={ SKILLS.html } totalProjects={ 2 } onSelect={ openDetail } />
 */
function SkillCard({ skill, totalProjects, onSelect }) {
  const Icon = SKILL_ICONS[skill.id];
  const { step } = getSkillStep(skill.id);
  const touchProps = useTouchHover({ releaseDelay: 600 });

  return (
    <ButtonBase
      onClick={ () => onSelect(skill.id) }
      aria-haspopup="dialog"
      aria-label={ `${skill.name} 자세히 보기 (STEP ${step}, ${SKILL_LEVELS[skill.level]})` }
      { ...touchProps }
      sx={[{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        justifyContent: 'flex-start',
        gap: { xs: 1.25, md: 1.5 },
        p: { xs: 1.75, md: 2.25 },
        textAlign: 'left',
        borderRadius: 3,
        bgcolor: 'var(--color-bg-primary)',
        border: '2px solid var(--color-border)',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.06)',
        willChange: 'transform',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
        '&.Mui-focusVisible': { outline: '3px solid var(--color-primary)', outlineOffset: 2 },
      },
      cardHoverSx,
      {
        [REDUCED_MOTION_MEDIA]: {
          transition: 'none',
          '&&, && .skill-logo__icon, && .skill-card__more-icon': { transform: 'none', transition: 'none' },
        },
      }]}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
        <SkillLogoBadge icon={ Icon } tooltip={ `${skill.name} · ${SKILL_LEVELS[skill.level]}` } />
        <Box
          component="span"
          sx={{
            px: 1,
            py: 0.25,
            borderRadius: '999px',
            bgcolor: 'var(--color-bg-secondary)',
            color: 'var(--color-text-muted)',
            fontFamily: '"JetBrains Mono", Consolas, monospace',
            fontSize: '0.68rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            whiteSpace: 'nowrap',
          }}
        >
          STEP {step}
        </Box>
      </Box>

      <Box>
        <Box
          component="span"
          sx={{
            display: 'block',
            color: 'var(--color-text-primary)',
            fontWeight: 800,
            fontSize: { xs: '1rem', md: '1.15rem' },
            lineHeight: 1.3,
          }}
        >
          {skill.name}
        </Box>
        <Box component="span" sx={{ display: 'block', color: 'var(--color-text-muted)', fontSize: '0.78rem', fontWeight: 600 }}>
          {skill.category}
        </Box>
      </Box>

      <SkillLevelBar level={ skill.level } isCompact />

      <Box
        sx={{
          mt: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
          pt: 1,
          borderTop: '1px dashed var(--color-border)',
          fontSize: '0.75rem',
          fontWeight: 600,
        }}
      >
        <Box component="span" sx={{ color: 'var(--color-text-muted)' }}>
          프로젝트 {skill.projectIds.length} / {totalProjects}
        </Box>
        <Box
          component="span"
          className="skill-card__more"
          aria-hidden="true"
          sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.25, color: 'var(--color-text-secondary)', transition: 'color 0.2s ease' }}
        >
          자세히
          <ArrowForwardIcon className="skill-card__more-icon" sx={{ fontSize: 14, transition: 'transform 0.25s ease' }} />
        </Box>
      </Box>
    </ButtonBase>
  );
}

export default SkillCard;
