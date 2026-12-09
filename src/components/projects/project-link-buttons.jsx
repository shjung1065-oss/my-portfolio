import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

import InteractiveButton from '../ui/interactive-button.jsx';
import { BUTTON_RADIUS } from '../../utils/hover-effects.js';

/** 카드 클릭 영역보다 위에 놓이는 버튼 공통 배치 (색 · 모양은 InteractiveButton 의 tone 이 정함) */
const linkButtonSx = {
  position: 'relative',
  zIndex: 1,
  textTransform: 'none',
  whiteSpace: 'nowrap',
};

/** 클릭 시 살짝 눌리는 텍스트 링크 버튼 (View Details) */
const pressableSx = {
  ...linkButtonSx,
  borderRadius: BUTTON_RADIUS,
  fontWeight: 700,
  transition: 'transform 0.12s ease, background-color 0.2s ease',
  '&:active': { transform: 'scale(0.95)' },
};

/**
 * ProjectLinkButtons 컴포넌트
 *
 * Live Demo(새 창) · GitHub · 기여도 표시 · View Details 버튼 묶음입니다.
 * 카드 전체 클릭 영역보다 위(z-index)에 있어 버튼을 누르면 버튼 동작만 실행됩니다.
 * 버튼 규칙: Live Demo = 주요(solid), GitHub = 보조(outline), View Details = 텍스트 링크. 모두 알약형입니다.
 *
 * Props:
 * @param {object} project - 프로젝트 데이터 [Required]
 * @param {boolean} isCompact - 작은 버튼 사용 여부 [Optional, 기본값: false]
 * @param {boolean} hasDetailButton - View Details 버튼 표시 여부 [Optional, 기본값: true]
 * @param {boolean} hasContribution - 기여도 표시 여부 (상세 페이지는 정보 목록에 따로 표시) [Optional, 기본값: true]
 *
 * Example usage:
 * <ProjectLinkButtons project={ project } isCompact />
 */
function ProjectLinkButtons({ project, isCompact = false, hasDetailButton = true, hasContribution = true }) {
  const size = isCompact ? 'small' : 'medium';

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
      <InteractiveButton
        tone="solid"
        size={ size }
        href={ project.detail_url }
        target="_blank"
        rel="noopener noreferrer"
        endIcon={ <OpenInNewIcon fontSize="small" /> }
        aria-label={ `${project.title} Live Demo (새 창)` }
        sx={ linkButtonSx }
      >
        Live Demo
      </InteractiveButton>

      {project.github_url && (
        <InteractiveButton
          tone="outline"
          size={ size }
          href={ project.github_url }
          target="_blank"
          rel="noopener noreferrer"
          startIcon={ <GitHubIcon fontSize="small" /> }
          aria-label={ `${project.title} GitHub 저장소 (새 창)` }
          sx={ linkButtonSx }
        >
          GitHub
        </InteractiveButton>
      )}

      {hasContribution && project.contribution != null && (
        <Box
          component="span"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.5,
            px: isCompact ? 1.25 : 1.5,
            borderRadius: BUTTON_RADIUS,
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
