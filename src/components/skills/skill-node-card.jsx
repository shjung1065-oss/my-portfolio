import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import CssIcon from '@mui/icons-material/Css';
import DnsOutlinedIcon from '@mui/icons-material/DnsOutlined';
import HtmlIcon from '@mui/icons-material/Html';
import HubOutlinedIcon from '@mui/icons-material/HubOutlined';
import JavascriptIcon from '@mui/icons-material/Javascript';
import StorageOutlinedIcon from '@mui/icons-material/StorageOutlined';

import SkillLevelBar from './skill-level-bar.jsx';
import SkillLogoBadge from './skill-logo-badge.jsx';
import useTouchHover from '../../hooks/use-touch-hover.js';
import { interactiveSx, REDUCED_MOTION_MEDIA } from '../../utils/hover-effects.js';
import { SKILL_LEVELS } from '../../utils/skill-tree-data.js';

/** 카드 hover · focus · touch 시: 카드가 떠오르고 로고가 한 바퀴 돌며 빛남 */
const nodeHoverSx = interactiveSx({
  '': {
    transform: 'translateY(-4px)',
    borderColor: 'var(--color-primary)',
    boxShadow: '0 10px 22px rgba(0, 0, 0, 0.12)',
  },
  ' .skill-logo__icon': {
    transform: 'rotate(360deg) scale(1.12)',
    bgcolor: 'var(--color-primary)',
    boxShadow: '0 0 0 4px rgba(112, 181, 31, 0.18), 0 0 18px 2px rgba(112, 181, 31, 0.55)',
  },
}, '&.Mui-focusVisible');

const SKILL_ICONS = {
  html: HtmlIcon,
  css: CssIcon,
  javascript: JavascriptIcon,
  react: HubOutlinedIcon,
  nodejs: DnsOutlinedIcon,
  supabase: StorageOutlinedIcon,
};

/**
 * SkillNodeCard 컴포넌트
 *
 * Skill Tree 의 노드 하나입니다. 아이콘 · 기술 이름 · 숙련도 바 · 사용 프로젝트 수를 보여줍니다.
 * 누르면 선택되어 상세 패널에 내용이 표시됩니다.
 * 마우스를 올리거나 키보드로 포커스하거나 터치하면 카드가 떠오르고, 로고가 한 바퀴 돌며 빛납니다.
 * 로고에는 기술 이름 · 숙련도 툴팁이 표시됩니다.
 *
 * Props:
 * @param {object} skill - { id, name, level, projectCount } [Required]
 * @param {number} totalProjects - 전체 프로젝트 수 [Required]
 * @param {boolean} isSelected - 선택 여부 [Optional, 기본값: false]
 * @param {function} onSelect - 눌렀을 때 실행, skill.id 를 전달 [Required]
 * @param {string} detailPanelId - 상세 패널 요소 id (aria-controls) [Optional]
 *
 * Example usage:
 * <SkillNodeCard skill={ SKILLS.html } totalProjects={ 2 } isSelected onSelect={ setSelectedId } />
 */
function SkillNodeCard({ skill, totalProjects, isSelected = false, onSelect, detailPanelId }) {
  const Icon = SKILL_ICONS[skill.id];
  const touchProps = useTouchHover({ releaseDelay: 600 });

  return (
    <ButtonBase
      onClick={ () => onSelect(skill.id) }
      aria-pressed={ isSelected }
      aria-controls={ detailPanelId }
      aria-label={ `${skill.name} 자세히 보기` }
      { ...touchProps }
      sx={[{
        width: '100%',
        maxWidth: 220,
        mx: 'auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        gap: { xs: 1, md: 1.25 },
        p: { xs: 1.5, md: 2 },
        textAlign: 'left',
        borderRadius: 3,
        bgcolor: 'var(--color-bg-primary)',
        border: '2px solid',
        borderColor: isSelected ? 'var(--color-primary)' : 'var(--color-border)',
        boxShadow: isSelected ? '0 8px 20px rgba(112, 181, 31, 0.25)' : '0 1px 3px rgba(0, 0, 0, 0.06)',
        willChange: 'transform',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
        '&.Mui-focusVisible': { outline: '3px solid var(--color-primary)', outlineOffset: 2 },
      },
      nodeHoverSx,
      {
        [REDUCED_MOTION_MEDIA]: {
          transition: 'none',
          '&&, && .skill-logo__icon': { transform: 'none', transition: 'none' },
        },
      }]}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <SkillLogoBadge
          icon={ Icon }
          tooltip={ `${skill.name} · ${SKILL_LEVELS[skill.level]}` }
          isSelected={ isSelected }
        />
        <Box
          component="span"
          sx={{
            color: 'var(--color-text-primary)',
            fontWeight: 700,
            fontSize: { xs: '0.95rem', md: '1.05rem' },
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {skill.name}
        </Box>
      </Box>

      <SkillLevelBar level={ skill.level } isCompact />

      <Box component="span" sx={{ color: 'var(--color-text-muted)', fontSize: '0.72rem', fontWeight: 600 }}>
        프로젝트 {skill.projectCount} / {totalProjects}
      </Box>
    </ButtonBase>
  );
}

export default SkillNodeCard;
