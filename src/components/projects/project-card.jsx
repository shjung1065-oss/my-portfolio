import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';

import ProjectLinkButtons from './project-link-buttons.jsx';
import ProjectThumbnail from './project-thumbnail.jsx';
import TechStackBadges from './tech-stack-badges.jsx';

/**
 * ProjectCard 컴포넌트
 *
 * 프로젝트 썸네일 카드입니다. 카드 아무 곳이나 누르면 상세 페이지로 이동합니다.
 * (제목 링크를 카드 전체로 늘리는 stretched-link 방식 → 버튼 안에 버튼이 중첩되지 않음)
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
  return (
    <Card
      component="article"
      className={ isFeatured ? 'project-card project-card--featured' : 'project-card' }
      elevation={ 0 }
      sx={{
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
        transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
        '@media (hover: hover)': {
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
            borderColor: 'var(--color-primary)',
          },
          '&:hover .project-thumbnail__image': { transform: 'scale(1.05)' },
        },
        /** 모바일 터치 피드백 */
        '&:active': { transform: 'scale(0.98)' },
        '&:focus-within': { borderColor: 'var(--color-primary)' },
      }}
    >
      <ProjectThumbnail
        src={ project.thumbnail_url }
        alt={ `${project.title} 사이트 미리보기` }
        title={ project.title }
        coverImageUrl={ project.cover_image_url }
        coverEmoji={ project.cover_emoji }
        isPriority={ isFeatured }
      />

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
