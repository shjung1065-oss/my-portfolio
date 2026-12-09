import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

import InteractiveButton from '../ui/interactive-button.jsx';

/** 카드 클릭 영역보다 위에 놓이는 버튼 공통 스타일 */
const linkButtonSx = {
  position: 'relative',
  zIndex: 1,
  borderRadius: 2,
  textTransform: 'none',
  fontWeight: 700,
  whiteSpace: 'nowrap',
};

/** 클릭 시 살짝 눌리는 버튼 애니메이션 (View Details 텍스트 버튼용) */
const pressableSx = {
  ...linkButtonSx,
  transition: 'transform 0.12s ease, background-color 0.2s ease',
  '&:active': { transform: 'scale(0.95)' },
};

/**
 * ProjectLinkButtons 컴포넌트
 *
 * Live Demo(새 창) · GitHub · 기여도 표시 · View Details 버튼 묶음입니다.
 * 카드 전체 클릭 영역보다 위(z-index)에 있어 버튼을 누르면 버튼 동작만 실행됩니다.
 * Live Demo · GitHub 는 3D 변형 · 그라데이션 · 리플 효과가 있는 InteractiveButton 입니다.
 *
 * Props:
 * @param {object} project - 프로젝트 데이터 [Required]
 * @param {boolean} isCompact - 작은 버튼 사용 여부 [Optional, 기본값: false]
 * @param {boolean} hasDetailButton - View Details 버튼 표시 여부 [Optional, 기본값: true]
 *
 * Example usage:
 * <ProjectLinkButtons project={ project } isCompact />
 */
function ProjectLinkButtons({ project, isCompact = false, hasDetailButton = true }) {
  const size = isCompact ? 'small' : 'medium';

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
      <InteractiveButton
        tone="solid"
        variant="contained"
        disableElevation
        size={ size }
        href={ project.detail_url }
        target="_blank"
        rel="noopener noreferrer"
        endIcon={ <OpenInNewIcon fontSize="small" /> }
        aria-label={ `${project.title} Live Demo (새 창)` }
        sx={{
          ...linkButtonSx,
          bgcolor: 'var(--color-button-primary)',
          color: 'var(--color-on-primary)',
          '&:hover': { bgcolor: 'var(--color-button-primary)' },
        }}
      >
        Live Demo
      </InteractiveButton>

      {project.github_url && (
        <InteractiveButton
          tone="outline"
          variant="outlined"
          size={ size }
          href={ project.github_url }
          target="_blank"
          rel="noopener noreferrer"
          startIcon={ <GitHubIcon fontSize="small" /> }
          aria-label={ `${project.title} GitHub 저장소 (새 창)` }
          sx={{
            ...linkButtonSx,
            color: 'var(--color-text-primary)',
            borderColor: 'var(--color-border)',
            '&:hover': { borderColor: 'var(--color-primary)', bgcolor: 'transparent' },
          }}
        >
          GitHub
        </InteractiveButton>
      )}

      {project.contribution != null && (
        <Box
          component="span"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.5,
            px: isCompact ? 1.25 : 1.5,
            borderRadius: 2,
            bgcolor: 'var(--color-bg-secondary)',
            border: '1px dashed var(--color-border)',
            color: 'var(--color-text-secondary)',
            fontSize: isCompact ? '0.8rem' : '0.875rem',
            fontWeight: 600,
            whiteSpace: 'nowrap',
          }}
        >
          기여도
          <Box component="strong" sx={{ color: 'var(--color-secondary)', fontWeight: 800 }}>
            {project.contribution}%
          </Box>
        </Box>
      )}

      {hasDetailButton && (
        <Button
          variant="text"
          size={ size }
          component={ RouterLink }
          to={ `/projects/${project.id}` }
          sx={{ ...pressableSx, color: 'var(--color-link)', '&:hover': { color: 'var(--color-link-hover)' } }}
        >
          View Details
        </Button>
      )}
    </Box>
  );
}

export default ProjectLinkButtons;
