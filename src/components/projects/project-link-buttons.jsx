import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

/** 클릭 시 살짝 눌리는 버튼 애니메이션 */
const pressableSx = {
  position: 'relative',
  zIndex: 1,
  borderRadius: 2,
  textTransform: 'none',
  fontWeight: 700,
  whiteSpace: 'nowrap',
  transition: 'transform 0.12s ease, background-color 0.2s ease',
  '&:active': { transform: 'scale(0.95)' },
};

/**
 * ProjectLinkButtons 컴포넌트
 *
 * Live Demo(새 창) · GitHub · View Details 버튼 묶음입니다.
 * 카드 전체 클릭 영역보다 위(z-index)에 있어 버튼을 누르면 버튼 동작만 실행됩니다.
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
      <Button
        variant="contained"
        size={ size }
        href={ project.detail_url }
        target="_blank"
        rel="noopener noreferrer"
        endIcon={ <OpenInNewIcon fontSize="small" /> }
        aria-label={ `${project.title} Live Demo (새 창)` }
        sx={{
          ...pressableSx,
          bgcolor: 'var(--color-button-primary)',
          color: 'var(--color-on-primary)',
          '&:hover': { bgcolor: 'var(--color-button-hover)' },
        }}
      >
        Live Demo
      </Button>

      {project.github_url && (
        <Button
          variant="outlined"
          size={ size }
          href={ project.github_url }
          target="_blank"
          rel="noopener noreferrer"
          startIcon={ <GitHubIcon fontSize="small" /> }
          aria-label={ `${project.title} GitHub 저장소 (새 창)` }
          sx={{
            ...pressableSx,
            color: 'var(--color-text-primary)',
            borderColor: 'var(--color-border)',
            '&:hover': { borderColor: 'var(--color-text-primary)', bgcolor: 'var(--color-bg-secondary)' },
          }}
        >
          GitHub
        </Button>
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
