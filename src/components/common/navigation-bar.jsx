import { useCallback, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import HamburgerButton from './hamburger-button.jsx';
import MobileNavDrawer from './mobile-nav-drawer.jsx';
import SectionNav from './section-nav.jsx';
import SnsLinks from './sns-links.jsx';
import ThemeToggleButton from './theme-toggle-button.jsx';
import useActiveSection from '../../hooks/use-active-section.js';
import useScrollDirection from '../../hooks/use-scroll-direction.js';
import { smoothScrollToSection } from '../../utils/scroll-to-id.js';
import { HEADER_HEIGHT, NAV_ITEMS, NAV_NAVY, SECTION_ITEMS, SECTION_NAV_HEIGHT } from '../../utils/nav-items.js';

const SECTION_IDS = SECTION_ITEMS.map((item) => item.id);

/** 섹션 제목이 헤더에 가려지지 않도록 남길 여유 공간(px) */
const SCROLL_GAP = 16;

/**
 * NavigationBar 컴포넌트
 *
 * 상단 고정 내비게이션 바입니다. 배경은 Hero 와 같은 남색, 활성 탭은 Primary(연두) 밑줄로 표시합니다.
 * 로고 자리에는 이름과 직무(소통하는 프론트엔드 개발자)를 보여 사이트 주제를 바로 전달합니다.
 *
 * 스크롤 반응형 동작:
 * - 아래로 스크롤하면 헤더가 위로 숨고(transform), 위로 스크롤하면 다시 나타납니다.
 * - 홈 화면에서는 섹션 바로가기 줄이 붙고, 현재 섹션을 Intersection Observer 로 표시합니다.
 * - 모바일(900px 미만)에서는 메뉴가 햄버거 버튼 + 오른쪽 사이드 메뉴로 바뀝니다.
 * - 다크모드 토글은 데스크톱에서는 SNS 아이콘 옆, 모바일에서는 햄버거 버튼 옆에 있습니다.
 *
 * Props: 없음
 *
 * Example usage:
 * <NavigationBar />
 */
function NavigationBar() {
  const { pathname } = useLocation();
  const isHomePage = pathname === '/';
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isHidden } = useScrollDirection({ offset: HEADER_HEIGHT, isLocked: isMenuOpen });
  const activeSectionId = useActiveSection(SECTION_IDS, isHomePage);

  const toggleMenu = useCallback(() => setIsMenuOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  /** 섹션으로 부드럽게 이동. 헤더가 다시 나타날 때를 대비해 헤더 높이만큼 띄움 */
  const handleSectionClick = useCallback((id) => {
    const isSectionNavVisible = window.matchMedia('(min-width: 600px)').matches;
    const offset = HEADER_HEIGHT + (isSectionNavVisible ? SECTION_NAV_HEIGHT : 0) + SCROLL_GAP;
    if (smoothScrollToSection(id, offset)) {
      window.history.replaceState(null, '', `#${id}`);
    }
  }, []);

  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        /** 모바일 메뉴가 열리면 Drawer 위로 올려 X 버튼이 보이게 함 */
        zIndex: (theme) => (isMenuOpen ? theme.zIndex.drawer + 1 : 10),
        width: '100%',
        bgcolor: NAV_NAVY,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
        transform: isHidden ? 'translateY(-100%)' : 'translateY(0)',
        transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        willChange: 'transform',
      }}
    >
      <Container
        maxWidth="md"
        component="nav"
        aria-label="주 메뉴"
        sx={{
          height: HEADER_HEIGHT,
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
            sx={{ color: 'var(--color-accent-on-navy)', fontWeight: 600, fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.875rem' } }}
          >
            소통하는 프론트엔드 개발자
          </Box>
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
          <Box component="ul" sx={{ display: 'flex', gap: 1, listStyle: 'none', m: 0, p: 0 }}>
            {NAV_ITEMS.map((item) => (
              <Box component="li" key={ item.to }>
                <Box
                  component={ NavLink }
                  to={ item.to }
                  end={ item.to === '/' }
                  sx={{
                    display: 'block',
                    px: 1.5,
                    py: 1,
                    color: 'rgba(255, 255, 255, 0.75)',
                    fontSize: '1rem',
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

          <Box sx={{ display: 'flex', alignItems: 'center', pl: 1.5, ml: 0.5, borderLeft: '1px solid rgba(255, 255, 255, 0.2)' }}>
            <SnsLinks color="#FFFFFF" />
            <ThemeToggleButton />
          </Box>
        </Box>

        <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 0.5, mr: -1 }}>
          <ThemeToggleButton />
          <HamburgerButton isOpen={ isMenuOpen } onClick={ toggleMenu } />
        </Box>
      </Container>

      {isHomePage && <SectionNav activeId={ activeSectionId } onSectionClick={ handleSectionClick } />}

      <MobileNavDrawer
        isOpen={ isMenuOpen }
        onClose={ closeMenu }
        isHomePage={ isHomePage }
        activeSectionId={ activeSectionId }
        onSectionClick={ handleSectionClick }
      />
    </Box>
  );
}

export default NavigationBar;
