import { NavLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import SnsLinks from './sns-links.jsx';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Me', to: '/about' },
  { label: 'Projects', to: '/projects' },
];

/** Hero 섹션과 같은 남색. 라이트/다크 모드와 상관없이 고정합니다. */
const NAV_NAVY = '#1F2A44';

/**
 * NavigationBar 컴포넌트
 *
 * 상단 고정 내비게이션 바입니다. 배경은 Hero 와 같은 남색, 활성 탭은 Primary(연두) 밑줄로 표시합니다.
 * 로고 자리에는 이름과 직무(소통하는 프론트엔드 개발자)를 보여 사이트 주제를 바로 전달합니다.
 *
 * Props: 없음
 *
 * Example usage:
 * <NavigationBar />
 */
function NavigationBar() {
  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        width: '100%',
        bgcolor: NAV_NAVY,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
      }}
    >
      <Container
        maxWidth="md"
        component="nav"
        sx={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: { xs: 2, md: 3 },
        }}
      >
        <Box
          component={ NavLink }
          to="/"
          aria-label="정세희, 소통하는 프론트엔드 개발자 - 홈으로"
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'baseline' },
            gap: { xs: 0, sm: 1 },
            color: '#FFFFFF',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            lineHeight: 1.2,
          }}
        >
          <Box component="span" sx={{ fontWeight: 800, fontSize: { xs: '1.1rem', md: '1.25rem' } }}>
            정세희
          </Box>
          <Box
            component="span"
            sx={{ color: 'var(--color-primary-light)', fontWeight: 600, fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.875rem' } }}
          >
            소통하는 프론트엔드 개발자
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Box component="ul" sx={{ display: 'flex', gap: { xs: 0.5, sm: 1 }, listStyle: 'none', m: 0, p: 0 }}>
            {NAV_ITEMS.map((item) => (
              <Box component="li" key={ item.to }>
                <Box
                  component={ NavLink }
                  to={ item.to }
                  end={ item.to === '/' }
                  sx={{
                    display: 'block',
                    px: { xs: 1, sm: 1.5 },
                    py: 1,
                    color: 'rgba(255, 255, 255, 0.75)',
                    fontSize: { xs: '0.875rem', md: '1rem' },
                    fontWeight: 500,
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                    borderBottom: '3px solid transparent',
                    transition: 'color 0.2s ease, border-color 0.2s ease',
                    '&:hover': { color: '#FFFFFF' },
                    '&.active': {
                      color: '#FFFFFF',
                      fontWeight: 700,
                      borderBottomColor: 'var(--color-primary)',
                    },
                  }}
                >
                  {item.label}
                </Box>
              </Box>
            ))}
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', pl: 1.5, ml: 0.5, borderLeft: '1px solid rgba(255, 255, 255, 0.2)' }}>
            <SnsLinks color="#FFFFFF" />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default NavigationBar;
