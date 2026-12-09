import { Link as RouterLink } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import InteractiveButton from '../ui/interactive-button.jsx';
import ProjectFlipCard from './project-flip-card.jsx';
import ProjectCardSkeleton from './project-card-skeleton.jsx';
import useProjects from '../../hooks/use-projects.js';

/** 홈에서 보여줄 대표 프로젝트 최대 개수 */
const HOME_PROJECT_LIMIT = 4;
const SKELETON_COUNT = 2;

/**
 * HomeProjectsSection 컴포넌트
 *
 * 홈 페이지의 Projects 섹션입니다.
 * Supabase 에서 불러온 프로젝트 중 앞에서부터 최대 4개를 썸네일 카드로 보여주고,
 * 전체 Projects 페이지로 이동하는 '더 보기' 버튼을 둡니다.
 * 카드는 마우스를 올리면 180도 회전해 뒷면(기술 스택 · 링크)을 보여주는 ProjectFlipCard 입니다.
 *
 * Props:
 * @param {string} label - 상단 배지 텍스트 (예: 'SECTION 04') [Required]
 *
 * Example usage:
 * <HomeProjectsSection label="SECTION 04" />
 */
function HomeProjectsSection({ label }) {
  const { projects, isLoading, hasError, reload } = useProjects();
  const homeProjects = projects.slice(0, HOME_PROJECT_LIMIT);

  return (
    <Card
      component="section"
      id="projects"
      elevation={ 0 }
      sx={{
        position: 'relative',
        overflow: 'hidden',
        bgcolor: 'var(--color-bg-secondary)',
        border: '1px solid var(--color-border)',
        borderRadius: 3,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          bottom: 0,
          width: 6,
          bgcolor: 'var(--color-secondary)',
        },
      }}
    >
      <CardContent sx={{ p: { xs: 3, md: 4 }, pl: { xs: 4, md: 5 } }}>
        <Box
          component="span"
          sx={{
            display: 'inline-block',
            mb: 1.5,
            px: 1.25,
            py: 0.25,
            borderRadius: 10,
            bgcolor: 'var(--color-primary-light)',
            color: 'var(--color-text-primary)',
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
          }}
        >
          {label}
        </Box>
        <Typography
          component="h2"
          sx={{
            mb: 1,
            color: 'var(--color-text-primary)',
            fontWeight: 700,
            fontSize: { xs: '1.375rem', md: '1.75rem' },
            lineHeight: 1.2,
          }}
        >
          Projects
        </Typography>
        <Typography sx={{ mb: 3, color: 'var(--color-text-secondary)', fontSize: { xs: '0.95rem', md: '1rem' }, lineHeight: 1.6 }}>
          직접 기획하고 개발해 배포까지 완료한 대표 작업물이에요. 카드에 마우스를 올리면 뒤집혀서 자세한 내용이 보여요.
        </Typography>

        {hasError && (
          <Alert
            severity="error"
            action={ <Button color="inherit" size="small" onClick={ reload }>다시 시도</Button> }
            sx={{ mb: 3 }}
          >
            프로젝트를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.
          </Alert>
        )}

        {!isLoading && !hasError && homeProjects.length === 0 && (
          <Box sx={{ py: 6, textAlign: 'center', color: 'var(--color-text-muted)' }}>
            아직 공개된 프로젝트가 없어요. 곧 채워질 예정입니다!
          </Box>
        )}

        {(isLoading || homeProjects.length > 0) && (
          <Grid container spacing={{ xs: 2.5, md: 3 }}>
            {isLoading
              ? Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <Grid key={ index } size={{ xs: 12, sm: 6 }}>
                  <ProjectCardSkeleton />
                </Grid>
              ))
              : homeProjects.map((project) => (
                <Grid key={ project.id } size={{ xs: 12, sm: 6 }}>
                  <ProjectFlipCard project={ project } />
                </Grid>
              ))}
          </Grid>
        )}

        <Box sx={{ display: 'flex', justifyContent: 'center', mt: { xs: 3, md: 4 } }}>
          <InteractiveButton
            tone="outline"
            component={ RouterLink }
            to="/projects"
            variant="outlined"
            size="large"
            endIcon={ <ArrowForwardIcon /> }
            sx={{
              px: 3,
              borderRadius: '28px',
              fontWeight: 700,
              color: 'var(--color-secondary)',
              borderColor: 'var(--color-secondary)',
              '& .MuiButton-endIcon': { transition: 'transform 0.2s ease' },
              '&:hover': { borderColor: 'var(--color-secondary)', bgcolor: 'transparent' },
              '&:hover .MuiButton-endIcon, &.Mui-focusVisible .MuiButton-endIcon': { transform: 'translateX(4px)' },
            }}
          >
            {!isLoading && projects.length > 0 ? `프로젝트 ${projects.length}개 모두 보기` : '더 보기'}
          </InteractiveButton>
        </Box>
      </CardContent>
    </Card>
  );
}

export default HomeProjectsSection;
