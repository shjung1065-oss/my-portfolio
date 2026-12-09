import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';

import ProjectCardOverlay from './project-card-overlay.jsx';
import ProjectLinkButtons from './project-link-buttons.jsx';
import ProjectThumbnail from './project-thumbnail.jsx';
import TechStackBadges from './tech-stack-badges.jsx';
import useTouchHover from '../../hooks/use-touch-hover.js';
import { interactiveSx, REDUCED_MOTION_MEDIA, SPRING_EASING } from '../../utils/hover-effects.js';

/**
 * 카드 호버(마우스 · 키보드 포커스 · 터치 공통) 효과
 * - 카드: 떠오름 + 그림자 확장 + 테두리 강조
 * - 썸네일: 확대 + 채도 · 밝기 필터
 * - 오버레이: 정보가 아래에서 떠오름
 */
const cardHoverSx = interactiveSx({
  '': {
    transform: 'translateY(-8px)',
    borderColor: 'var(--color-primary)',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.06), 0 24px 48px -12px rgba(31, 42, 68, 0.35)',
  },
  ' .project-thumbnail__image': { transform: 'scale(1.08)' },
  ' img.project-thumbnail__image': { filter: 'saturate(1.2) brightness(0.92)' },
  ' .project-card__overlay': { opacity: 1 },
  ' .project-card__overlay-content': { transform: 'translateY(0)' },
}, '&:has(:focus-visible)');

/**
 * ProjectCard 컴포넌트
 *
 * 프로젝트 썸네일 카드입니다. 카드 아무 곳이나 누르면 상세 페이지로 이동합니다.
 * (제목 링크를 카드 전체로 늘리는 stretched-link 방식 → 버튼 안에 버튼이 중첩되지 않음)
 * 마우스를 올리거나 키보드로 포커스하거나 터치하면 카드가 떠오르고, 썸네일이 확대되며 정보 오버레이가 나타납니다.
 * - Featured(상단): 최대 640 × 360 썸네일
 * - Grid(하단): 최대 380 × 214 썸네일
 *
 * Props:
 * @param {object} project - 프로젝트 데이터 [Required]
 * @param {boolean} isFeatured - 상단 대표 카드 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <ProjectCard project={ project } isFeatured />
 */
function ProjectCard({ project, isFeatured = false }) {
  const touchProps = useTouchHover({ releaseDelay: 400 });

  return (
    <Card
      component="article"
      className={ isFeatured ? 'project-card project-card--featured' : 'project-card' }
      elevation={ 0 }
      { ...touchProps }
      sx={[
        {
          position: 'relative',
          height: '100%',
          width: '100%',
          maxWidth: isFeatured ? 640 : 380,
          mx: 'auto',
          display: 'flex',
          flexDirection: 'column',
          bgcolor: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border)',
          borderRadius: 3,
          overflow: 'hidden',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
          willChange: 'transform',
          transition: `transform 0.4s ${SPRING_EASING}, box-shadow 0.4s ease, border-color 0.25s ease`,
          '&:focus-within': { borderColor: 'var(--color-primary)' },
        },
        cardHoverSx,
        { [REDUCED_MOTION_MEDIA]: { '&&': { transform: 'none' } } },
      ]}
    >
      <Box sx={{ position: 'relative' }}>
        <ProjectThumbnail
          src={ project.thumbnail_url }
          alt={ `${project.title} 사이트 미리보기` }
          title={ project.title }
          coverImageUrl={ project.cover_image_url }
          coverEmoji={ project.cover_emoji }
          isPriority={ isFeatured }
        />
        <ProjectCardOverlay techStack={ project.tech_stack } contribution={ project.contribution } />
      </Box>

      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: isFeatured ? 1.5 : 1.25,
          p: isFeatured ? { xs: 2, sm: 3 } : { xs: 1.75, sm: 2.25 },
        }}
      >
        <Box
          component={ isFeatured ? 'h2' : 'h3' }
          sx={{
            m: 0,
            color: 'var(--color-text-primary)',
            fontSize: isFeatured ? { xs: '1.25rem', md: '1.5rem' } : { xs: '1.05rem', md: '1.15rem' },
            fontWeight: 700,
            lineHeight: 1.3,
          }}
        >
          <Box
            component={ RouterLink }
            to={ `/projects/${project.id}` }
            sx={{
              color: 'inherit',
              textDecoration: 'none',
              /** 카드 전체를 덮는 클릭 영역 */
              '&::after': { content: '""', position: 'absolute', inset: 0, zIndex: 0 },
              '&:focus-visible': { outline: 'none' },
            }}
          >
            {project.title}
          </Box>
        </Box>

        <Box
          sx={{
            color: 'var(--color-text-secondary)',
            fontFamily: '"Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',
            fontWeight: 700,
            fontSize: isFeatured ? { xs: '0.95rem', md: '1rem' } : '0.9rem',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
          title={ project.description }
        >
          {project.description}
        </Box>

        <TechStackBadges items={ project.tech_stack } isCompact={ !isFeatured } />

        <Box sx={{ mt: 'auto', pt: 0.5 }}>
          <ProjectLinkButtons project={ project } isCompact={ !isFeatured } hasDetailButton={ isFeatured } />
        </Box>
      </Box>
    </Card>
  );
}

export default ProjectCard;
