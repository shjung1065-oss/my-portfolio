import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import NavigationBar from './components/common/navigation-bar.jsx';
import ReadingProgressBar from './components/common/reading-progress-bar.jsx';
import SiteFooter from './components/common/site-footer.jsx';
import HomePage from './pages/home-page.jsx';
import AboutPage from './pages/about-page.jsx';
import ProjectsPage from './pages/projects-page.jsx';
import ProjectDetailPage from './pages/project-detail-page.jsx';

function App() {
  /** Projects 페이지는 카드 그리드(640px · 380px × 3열)를 위해 넓은 컨테이너 사용 */
  const { pathname } = useLocation();
  const isWidePage = pathname.startsWith('/projects');
  /** 홈은 Hero 가 메뉴 바로 아래 붙어 보이도록 위쪽 여백을 줄임 */
  const isHomePage = pathname === '/';

  return (
    <Box sx={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ReadingProgressBar />
      <NavigationBar />

      <Box
        component="main"
        sx={{
          width: '100%',
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          py: { xs: 2, md: 4 },
        }}
      >
        <Container maxWidth={ isWidePage ? 'lg' : 'md' } sx={{ pt: isHomePage ? 0 : 4, pb: 4, px: { xs: 2, md: 3 } }}>
          <Routes>
            <Route path="/" element={ <HomePage /> } />
            <Route path="/about" element={ <AboutPage /> } />
            <Route path="/projects" element={ <ProjectsPage /> } />
            <Route path="/projects/:id" element={ <ProjectDetailPage /> } />
            <Route path="*" element={ <Navigate to="/" replace /> } />
          </Routes>
        </Container>
      </Box>

      <SiteFooter />
    </Box>
  );
}

export default App;
