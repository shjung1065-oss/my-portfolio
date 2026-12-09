import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import useMediaQuery from '@mui/material/useMediaQuery';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ThreeSixtyIcon from '@mui/icons-material/ThreeSixty';

import InteractiveButton from '../ui/interactive-button.jsx';
import ProjectLinkButtons from './project-link-buttons.jsx';
import ProjectThumbnail from './project-thumbnail.jsx';
import TechStackBadges from './tech-stack-badges.jsx';

const FLIP_TRANSITION = 'transform 0.7s cubic-bezier(0.4, 0.2, 0.2, 1)';

/** 앞면 · 뒷면 공통: 같은 칸에 겹쳐 놓고 뒷면을 숨김 */
const faceSx = {
  gridArea: '1 / 1',
  display: 'flex',
  flexDirection: 'column',
  minWidth: 0,
  borderRadius: 3,
  overflow: 'hidden',
  border: '1px solid var(--color-border)',
  bgcolor: 'var(--color-bg-primary)',
  backfaceVisibility: 'hidden',
  WebkitBackfaceVisibility: 'hidden',
};

/**
 * ProjectFlipCard 컴포넌트
 *
 * 홈 Projects 섹션용 3D 뒤집기 카드입니다.
 * - 앞면: 썸네일 · 제목 · 한 줄 설명
 * - 뒷면: 설명 · 기술 스택 · 자세히 보기 · Live Demo · GitHub · 기여도
 * 마우스를 올리면(또는 키보드로 카드 안에 들어가면) 180도 회전해 뒷면이 보입니다.
 * 마우스가 없는 터치 화면에서는 카드를 눌러 뒤집고, '앞면 보기'로 되돌립니다.
 * '동작 줄이기' 설정 시 회전 애니메이션 없이 바로 바뀝니다.
 *
 * Props:
 * @param {object} project - 프로젝트 데이터 { id, title, description, tech_stack, thumbnail_url, ... } [Required]
 *
 * Example usage:
 * <ProjectFlipCard project={ project } />
 */
function ProjectFlipCard({ project }) {
  const isTouchDevice = useMediaQuery('(hover: none)');
  const [isFlipped, setIsFlipped] = useState(false);

  /** 터치 화면: 링크·버튼이 아닌 곳을 누르면 뒤집기 */
  const handleCardClick = (event) => {
    if (!isTouchDevice) return;
    if (event.target.closest('a, button')) return;
    setIsFlipped((prev) => !prev);
  };

  const flippedTransform = 'rotateY(180deg)';

  return (
    <Box
      component="article"
      aria-label={ `${project.title} 프로젝트` }
      onClick={ handleCardClick }
      sx={{
        width: '100%',
        maxWidth: 380,
        height: '100%',
        mx: 'auto',
        perspective: '1200px',
        cursor: isTouchDevice ? 'pointer' : 'default',
      }}
    >
      <Box
        className="project-flip-card__inner"
        sx={{
          position: 'relative',
          display: 'grid',
          height: '100%',
          transformStyle: 'preserve-3d',
          transition: FLIP_TRANSITION,
          transform: isFlipped ? flippedTransform : 'none',
          '@media (hover: hover)': {
            '&:hover': { transform: flippedTransform },
          },
          '&:focus-within': { transform: flippedTransform },
          '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
        }}
      >
        {/* 앞면 (화면 표시용, 같은 내용이 뒷면에 있어 스크린리더에서는 숨김) */}
        <Box aria-hidden="true" sx={ faceSx }>
          <ProjectThumbnail
            src={ project.thumbnail_url }
            alt=""
            title={ project.title }
            coverImageUrl={ project.cover_image_url }
            coverEmoji={ project.cover_emoji }
          />
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1, p: { xs: 2, sm: 2.25 } }}>
            <Box sx={{ color: 'var(--color-text-primary)', fontWeight: 700, fontSize: { xs: '1.05rem', md: '1.15rem' }, lineHeight: 1.3 }}>
              {project.title}
            </Box>
            <Box
              sx={{
                color: 'var(--color-text-secondary)',
                fontSize: '0.9rem',
                lineHeight: 1.5,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {project.description}
            </Box>
            <Box
              sx={{
                mt: 'auto',
                pt: 0.5,
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                color: 'var(--color-secondary)',
                fontSize: '0.8rem',
                fontWeight: 700,
              }}
            >
              <ThreeSixtyIcon sx={{ fontSize: 18 }} />
              {isTouchDevice ? '눌러서 뒤집어 보기' : '마우스를 올리면 뒤집혀요'}
            </Box>
          </Box>
        </Box>

        {/* 뒷면 */}
        <Box
          sx={{
            ...faceSx,
            transform: 'rotateY(180deg)',
            borderColor: 'var(--color-primary)',
            borderWidth: 2,
            p: { xs: 2.25, sm: 2.75 },
            gap: 1.5,
            backgroundImage: 'linear-gradient(160deg, rgba(112, 181, 31, 0.12) 0%, transparent 45%)',
          }}
        >
          <Box component="span" sx={{ color: 'var(--color-secondary)', fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.1em' }}>
            PROJECT
          </Box>
          <Box
            component="h3"
            sx={{ m: 0, color: 'var(--color-text-primary)', fontWeight: 800, fontSize: { xs: '1.2rem', md: '1.3rem' }, lineHeight: 1.3 }}
          >
            {project.title}
          </Box>
          <Box sx={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            {project.description}
          </Box>

          <TechStackBadges items={ project.tech_stack } isCompact />

          <Box sx={{ mt: 'auto', display: 'flex', flexDirection: 'column', gap: 1.25, pt: 1 }}>
            <InteractiveButton
              tone="navy"
              component={ RouterLink }
              to={ `/projects/${project.id}` }
              variant="contained"
              disableElevation
              endIcon={ <ArrowForwardIcon /> }
              sx={{
                borderRadius: 2,
                fontWeight: 800,
                bgcolor: 'var(--color-navy)',
                color: 'var(--color-on-navy)',
                '&:hover': { bgcolor: 'var(--color-navy)' },
              }}
            >
              자세히 보기
            </InteractiveButton>
            <ProjectLinkButtons project={ project } isCompact hasDetailButton={ false } />
            {isTouchDevice && (
              <Button
                size="small"
                startIcon={ <ThreeSixtyIcon /> }
                onClick={ () => setIsFlipped(false) }
                sx={{ alignSelf: 'flex-start', color: 'var(--color-text-secondary)', fontWeight: 600 }}
              >
                앞면 보기
              </Button>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default ProjectFlipCard;
