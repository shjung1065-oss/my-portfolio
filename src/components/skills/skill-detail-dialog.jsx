import { useRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import CloseIcon from '@mui/icons-material/Close';
import FolderOutlinedIcon from '@mui/icons-material/FolderOutlined';

import SkillLevelBar from './skill-level-bar.jsx';
import { SKILL_ICONS } from '../../utils/skill-icons.js';
import { getSkillStep, PROJECT_TITLES, SKILLS } from '../../utils/skill-tree-data.js';

const TITLE_ID = 'skill-detail-title';

const subTitleSx = {
  m: 0,
  mb: 1.25,
  color: 'var(--color-text-primary)',
  fontSize: '0.95rem',
  fontWeight: 800,
};

/** 학습 흐름 칩 (누르면 그 기술 상세로 바뀜) */
const flowChipSx = {
  fontWeight: 700,
  bgcolor: 'var(--color-bg-secondary)',
  color: 'var(--color-text-primary)',
  border: '1px solid var(--color-border)',
  '& .MuiChip-icon': { color: 'var(--color-secondary)' },
  '&:hover, &.Mui-focusVisible': { bgcolor: 'var(--color-primary-light)', borderColor: 'var(--color-primary)' },
};

/**
 * SkillDetailDialog 컴포넌트
 *
 * 스킬 카드를 누르면 열리는 상세 팝업입니다.
 * - 머리: 로고 · 기술 이름 · 분류 · 학습 단계(STEP n / 4)
 * - 숙련도 바, 할 수 있는 일
 * - 사용한 프로젝트: 프로젝트 상세 페이지 링크
 * - 학습 흐름: 먼저 배운 기술 → 이 기술 → 다음 기술 (칩을 누르면 팝업 안에서 그 기술로 바뀜)
 * ESC · 바깥 클릭 · 닫기 버튼으로 닫히고, 닫으면 눌렀던 카드로 포커스가 돌아갑니다. (MUI Dialog)
 *
 * Props:
 * @param {boolean} isOpen - 팝업 열림 여부 [Required]
 * @param {object} skill - { id, name, category, level, canDo, projectIds } [Required]
 * @param {number} totalProjects - 전체 프로젝트 수 [Required]
 * @param {function} onClose - 팝업을 닫을 때 실행할 함수 [Required]
 * @param {function} onSelect - 학습 흐름에서 다른 기술을 눌렀을 때 실행, 기술 id 를 전달 [Required]
 *
 * Example usage:
 * <SkillDetailDialog isOpen={ isOpen } skill={ SKILLS.react } totalProjects={ 2 } onClose={ close } onSelect={ setSelectedId } />
 */
function SkillDetailDialog({ isOpen, skill, totalProjects, onClose, onSelect }) {
  const titleRef = useRef(null);
  const Icon = SKILL_ICONS[skill.id];
  const { step, totalSteps, prevIds, nextIds } = getSkillStep(skill.id);

  /** 다른 기술로 바꾼 뒤, 눌렀던 칩이 사라지므로 제목으로 포커스를 옮겨 새 내용을 읽게 함 */
  const handleFlowSelect = (skillId) => {
    onSelect(skillId);
    requestAnimationFrame(() => titleRef.current?.focus());
  };

  const renderFlowChips = (ids) => ids.map((id) => {
    const FlowIcon = SKILL_ICONS[id];
    return (
      <Chip
        key={ id }
        icon={ <FlowIcon /> }
        label={ SKILLS[id].name }
        onClick={ () => handleFlowSelect(id) }
        aria-label={ `${SKILLS[id].name} 상세 보기` }
        sx={ flowChipSx }
      />
    );
  });

  return (
    <Dialog
      open={ isOpen }
      onClose={ onClose }
      fullWidth
      maxWidth="sm"
      aria-labelledby={ TITLE_ID }
      slotProps={{
        paper: {
          sx: {
            m: { xs: 2, sm: 4 },
            width: { xs: 'calc(100% - 32px)', sm: '100%' },
            borderRadius: 3,
            bgcolor: 'var(--color-bg-primary)',
            backgroundImage: 'none',
            color: 'var(--color-text-primary)',
            overflow: 'hidden',
          },
        },
      }}
    >
      {/* 머리: 연두 띠 + 로고 · 이름 · 분류 · 단계 */}
      <Box
        sx={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          p: { xs: 2.5, md: 3 },
          pr: 7,
          bgcolor: 'var(--color-bg-secondary)',
          borderBottom: '1px solid var(--color-border)',
          borderTop: '6px solid var(--color-primary)',
        }}
      >
        <Box
          aria-hidden="true"
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            width: { xs: 48, md: 56 },
            height: { xs: 48, md: 56 },
            borderRadius: 2.5,
            bgcolor: 'var(--color-primary)',
            color: 'var(--color-text-primary)',
            '& svg': { fontSize: { xs: 30, md: 36 } },
          }}
        >
          {Icon && <Icon />}
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Box
            component="h2"
            id={ TITLE_ID }
            ref={ titleRef }
            tabIndex={ -1 }
            sx={{ m: 0, fontSize: { xs: '1.4rem', md: '1.6rem' }, fontWeight: 800, lineHeight: 1.2, outline: 'none' }}
          >
            {skill.name}
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 0.75 }}>
            <Chip label={ skill.category } size="small" sx={{ bgcolor: 'var(--color-primary-light)', color: 'var(--color-text-primary)', fontWeight: 700 }} />
            <Chip
              label={ `STEP ${step} / ${totalSteps}` }
              size="small"
              variant="outlined"
              sx={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)', fontWeight: 700, fontFamily: '"JetBrains Mono", Consolas, monospace' }}
            />
          </Box>
        </Box>
        <IconButton
          onClick={ onClose }
          aria-label="닫기"
          sx={{ position: 'absolute', top: 12, right: 12, color: 'var(--color-text-secondary)' }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: { xs: 2.5, md: 3 }, overflowY: 'auto' }}>
        <Box component="section">
          <Box component="h3" sx={ subTitleSx }>숙련도</Box>
          <SkillLevelBar key={ skill.id } level={ skill.level } />
        </Box>

        <Box component="section">
          <Box component="h3" sx={ subTitleSx }>할 수 있는 일</Box>
          <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
            {skill.canDo.map((item) => (
              <Box
                component="li"
                key={ item }
                sx={{ display: 'flex', gap: 1, alignItems: 'flex-start', color: 'var(--color-text-secondary)', fontSize: { xs: '0.9rem', md: '0.95rem' }, lineHeight: 1.6 }}
              >
                <CheckCircleOutlinedIcon aria-hidden="true" sx={{ flexShrink: 0, fontSize: 18, mt: '3px', color: 'var(--color-secondary)' }} />
                {item}
              </Box>
            ))}
          </Box>
        </Box>

        <Box component="section">
          <Box component="h3" sx={ subTitleSx }>
            사용한 프로젝트
            <Box component="span" sx={{ ml: 0.75, color: 'var(--color-text-muted)', fontWeight: 600, fontSize: '0.85rem' }}>
              {skill.projectIds.length} / {totalProjects}
            </Box>
          </Box>
          {skill.projectIds.length > 0 ? (
            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {skill.projectIds.map((projectId) => (
                <Box component="li" key={ projectId }>
                  <Box
                    component={ RouterLink }
                    to={ `/projects/${projectId}` }
                    onClick={ onClose }
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.75,
                      px: 1.5,
                      py: 0.75,
                      borderRadius: '999px',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-primary)',
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                      transition: 'border-color 0.2s ease, background-color 0.2s ease',
                      '&:hover, &:focus-visible': { borderColor: 'var(--color-primary)', bgcolor: 'var(--color-primary-light)' },
                      '& .skill-project__arrow': { transition: 'transform 0.2s ease' },
                      '&:hover .skill-project__arrow, &:focus-visible .skill-project__arrow': { transform: 'translateX(3px)' },
                    }}
                  >
                    <FolderOutlinedIcon aria-hidden="true" sx={{ fontSize: 18, color: 'var(--color-accent)' }} />
                    {PROJECT_TITLES[projectId] ?? `프로젝트 ${projectId}`}
                    <ArrowForwardIcon className="skill-project__arrow" aria-hidden="true" sx={{ fontSize: 16 }} />
                  </Box>
                </Box>
              ))}
            </Box>
          ) : (
            <Box sx={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
              아직 프로젝트에 쓰지 않았어요. 지금 배우는 중이에요.
            </Box>
          )}
        </Box>

        {(prevIds.length > 0 || nextIds.length > 0) && (
          <Box component="section">
            <Box component="h3" sx={ subTitleSx }>학습 흐름</Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
              {prevIds.length > 0 && (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
                  <Box component="span" sx={{ minWidth: 92, color: 'var(--color-text-muted)', fontSize: '0.8rem', fontWeight: 700 }}>
                    먼저 배운 기술
                  </Box>
                  {renderFlowChips(prevIds)}
                </Box>
              )}
              {nextIds.length > 0 && (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
                  <Box component="span" sx={{ minWidth: 92, color: 'var(--color-text-muted)', fontSize: '0.8rem', fontWeight: 700 }}>
                    다음으로 이어짐
                  </Box>
                  {renderFlowChips(nextIds)}
                </Box>
              )}
            </Box>
          </Box>
        )}
      </Box>
    </Dialog>
  );
}

export default SkillDetailDialog;
