import { useEffect, useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CircularProgress from '@mui/material/CircularProgress';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import ProjectLinkButtons from '../components/projects/project-link-buttons.jsx';
import ProjectThumbnail from '../components/projects/project-thumbnail.jsx';
import TechStackBadges from '../components/projects/tech-stack-badges.jsx';
import { fetchProject } from '../utils/project-api.js';

/**
 * ProjectDetailPage 컴포넌트
 *
 * /projects/:id 경로에서 프로젝트 한 건의 상세 정보를 보여줍니다.
 *
 * Props: 없음
 *
 * Example usage:
 * <Route path="/projects/:id" element={ <ProjectDetailPage /> } />
 */
function ProjectDetailPage() {
  const { id } = useParams();
  const projectId = Number(id);
  const isValidId = Number.isInteger(projectId) && projectId > 0;
  const [response, setResponse] = useState({ key: null, project: null, hasError: false });

  useEffect(() => {
    if (!isValidId) return undefined;
    let isActive = true;
    fetchProject(projectId)
      .then((project) => {
        if (isActive) setResponse({ key: projectId, project, hasError: false });
      })
      .catch(() => {
        if (isActive) setResponse({ key: projectId, project: null, hasError: true });
      });
    return () => { isActive = false; };
  }, [projectId, isValidId]);

  const isLoading = isValidId && response.key !== projectId;
  const { project, hasError } = response;

  const backButton = (
    <Button
      component={ RouterLink }
      to="/projects"
      startIcon={ <ArrowBackIcon /> }
      sx={{ mb: 3, color: 'var(--color-link)', fontWeight: 700, textTransform: 'none' }}
    >
      프로젝트 목록
    </Button>
  );

  if (isLoading) {
    return (
      <Box sx={{ py: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, color: 'var(--color-text-muted)' }}>
        <CircularProgress sx={{ color: 'var(--color-primary)' }} />
        프로젝트를 불러오는 중이에요…
      </Box>
    );
  }

  if (hasError || !isValidId || !project) {
    return (
      <Box>
        {backButton}
        <Alert severity={ hasError ? 'error' : 'info' }>
          {hasError ? '프로젝트를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.' : '존재하지 않거나 비공개된 프로젝트예요.'}
        </Alert>
      </Box>
    );
  }

  return (
    <Box component="article" sx={{ width: '100%', maxWidth: 900, mx: 'auto' }}>
      {backButton}

      <Card elevation={ 0 } sx={{ border: '1px solid var(--color-border)', borderRadius: 3, overflow: 'hidden', bgcolor: 'var(--color-bg-primary)' }}>
        <ProjectThumbnail
          src={ project.thumbnail_url }
          alt={ `${project.title} 사이트 미리보기` }
          title={ project.title }
          coverImageUrl={ project.cover_image_url }
          coverEmoji={ project.cover_emoji }
          isPriority
        />

        <Box sx={{ p: { xs: 2.5, md: 4 }, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <Box
            component="h1"
            sx={{ m: 0, color: 'var(--color-text-primary)', fontWeight: 700, fontSize: { xs: '1.75rem', md: '2.5rem' }, lineHeight: 1.2 }}
          >
            {project.title}
          </Box>

          <Box sx={{ color: 'var(--color-text-secondary)', fontSize: { xs: '1rem', md: '1.15rem' }, lineHeight: 1.6 }}>
            {project.description}
          </Box>

          <Box>
            <Box component="h2" sx={{ m: 0, mb: 1, color: 'var(--color-text-primary)', fontSize: '1rem', fontWeight: 700 }}>
              기술 스택
            </Box>
            <TechStackBadges items={ project.tech_stack } />
          </Box>

          <ProjectLinkButtons project={ project } hasDetailButton={ false } />
        </Box>
      </Card>
    </Box>
  );
}

export default ProjectDetailPage;
