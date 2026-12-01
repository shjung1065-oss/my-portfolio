import { useEffect, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';

import ProjectCard from '../components/projects/project-card.jsx';
import ProjectCardSkeleton from '../components/projects/project-card-skeleton.jsx';
import { fetchProjects } from '../utils/project-api.js';

/** 상단 Featured 영역에 보여줄 프로젝트 수 (표시 순서 상위 N개) */
const FEATURED_COUNT = 2;

const sectionTitleSx = {
  m: 0,
  mb: { xs: 2, md: 3 },
  color: 'var(--color-text-primary)',
  fontWeight: 700,
  fontSize: { xs: '1.25rem', md: '1.5rem' },
  lineHeight: 1.3,
};

/**
 * ProjectsPage 컴포넌트
 *
 * 혼합형 레이아웃: 상단 Featured(데스크톱 2열 · 태블릿/모바일 1열) + 하단 전체 Grid(3열 · 2열 · 1열)
 * 데이터는 Supabase projects 테이블에서 불러옵니다.
 *
 * Props: 없음
 *
 * Example usage:
 * <ProjectsPage />
 */
function ProjectsPage() {
  const [reloadKey, setReloadKey] = useState(0);
  const [response, setResponse] = useState({ key: null, projects: [], hasError: false });

  useEffect(() => {
    let isActive = true;
    fetchProjects()
      .then((projects) => {
        if (isActive) setResponse({ key: reloadKey, projects, hasError: false });
      })
      .catch(() => {
        if (isActive) setResponse({ key: reloadKey, projects: [], hasError: true });
      });
    return () => { isActive = false; };
  }, [reloadKey]);

  const isLoading = response.key !== reloadKey;
  const { projects, hasError } = response;
  const featuredProjects = projects.slice(0, FEATURED_COUNT);

  return (
    <Box component="section" sx={{ width: '100%' }}>
      <Box sx={{ mb: { xs: 4, md: 6 }, textAlign: 'center' }}>
        <Box
          component="h1"
          sx={{
            m: 0,
            mb: 1.5,
            color: 'var(--color-text-primary)',
            fontWeight: 700,
            fontSize: { xs: '2rem', md: '3rem' },
            lineHeight: 1.2,
          }}
        >
          Projects
        </Box>
        <Box sx={{ width: 48, height: 4, mx: 'auto', mb: 2, borderRadius: 2, bgcolor: 'var(--color-secondary)' }} />
        <Box sx={{ color: 'var(--color-text-secondary)', fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.6 }}>
          직접 기획하고 개발해 배포까지 완료한 작업물입니다.
        </Box>
      </Box>

      {hasError && (
        <Alert
          severity="error"
          action={ <Button color="inherit" size="small" onClick={ () => setReloadKey((key) => key + 1) }>다시 시도</Button> }
          sx={{ mb: 4 }}
        >
          프로젝트 목록을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.
        </Alert>
      )}

      {!isLoading && !hasError && projects.length === 0 && (
        <Box sx={{ py: 8, textAlign: 'center', color: 'var(--color-text-muted)' }}>
          🛠️ 아직 공개된 프로젝트가 없어요. 곧 채워질 예정입니다!
        </Box>
      )}

      {(isLoading || featuredProjects.length > 0) && (
        <Box component="section" aria-labelledby="featured-projects-title" sx={{ mb: { xs: 6, md: 8 } }}>
          <Box component="h2" id="featured-projects-title" sx={ sectionTitleSx }>
            ⭐ Featured
          </Box>
          <Grid container spacing={{ xs: 2.5, md: 4 }}>
            {isLoading
              ? Array.from({ length: FEATURED_COUNT }, (_, index) => (
                <Grid key={ index } size={{ xs: 12, lg: 6 }}>
                  <ProjectCardSkeleton isFeatured />
                </Grid>
              ))
              : featuredProjects.map((project) => (
                <Grid key={ project.id } size={{ xs: 12, lg: featuredProjects.length > 1 ? 6 : 12 }}>
                  <ProjectCard project={ project } isFeatured />
                </Grid>
              ))}
          </Grid>
        </Box>
      )}

      {(isLoading || projects.length > 0) && (
        <Box component="section" aria-labelledby="all-projects-title">
          <Box component="h2" id="all-projects-title" sx={ sectionTitleSx }>
            All Projects
            {!isLoading && (
              <Box component="span" sx={{ ml: 1, color: 'var(--color-text-muted)', fontSize: '0.9em', fontWeight: 500 }}>
                ({projects.length})
              </Box>
            )}
          </Box>
          <Grid container spacing={{ xs: 2, md: 3 }}>
            {isLoading
              ? Array.from({ length: 3 }, (_, index) => (
                <Grid key={ index } size={{ xs: 12, sm: 6, md: 4 }}>
                  <ProjectCardSkeleton />
                </Grid>
              ))
              : projects.map((project) => (
                <Grid key={ project.id } size={{ xs: 12, sm: 6, md: 4 }}>
                  <ProjectCard project={ project } />
                </Grid>
              ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
}

export default ProjectsPage;
