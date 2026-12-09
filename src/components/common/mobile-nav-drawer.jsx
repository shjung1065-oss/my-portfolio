import { Link as RouterLink, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';

import SnsLinks from './sns-links.jsx';
import { isNavItemActive, NAV_ITEMS, NAV_NAVY, SECTION_ITEMS } from '../../utils/nav-items.js';

/** 페이지 목록: 섹션 메뉴(Contact)는 아래 '홈 섹션 바로가기'에 있으므로 빼서 중복을 없앰 */
const PAGE_ITEMS = NAV_ITEMS.filter((item) => !item.sectionId);

const groupTitleSx = {
  mb: 1,
  px: 3,
  color: 'rgba(255, 255, 255, 0.45)',
  fontSize: '0.75rem',
  fontWeight: 700,
  letterSpacing: '0.06em',
};

const linkSx = {
  display: 'block',
  px: 3,
  py: 1.5,
  color: 'rgba(255, 255, 255, 0.75)',
  fontSize: '1rem',
  fontWeight: 500,
  textDecoration: 'none',
  borderLeft: '3px solid transparent',
  transition: 'color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease',
  '&:hover': { color: '#FFFFFF', bgcolor: 'rgba(255, 255, 255, 0.06)' },
};

const activeSx = {
  color: '#FFFFFF',
  fontWeight: 700,
  borderLeftColor: 'var(--color-primary)',
  bgcolor: 'rgba(255, 255, 255, 0.06)',
};

/**
 * MobileNavDrawer 컴포넌트
 *
 * 모바일에서 햄버거 버튼으로 여는 오른쪽 사이드 메뉴입니다.
 * '페이지' 목록과 '홈 섹션 바로가기'(번호 02 ~ 05) 목록, SNS 링크를 보여줍니다.
 * 활성 표시는 데스크톱 상단 메뉴와 같은 규칙(isNavItemActive)을 따릅니다.
 * MUI Drawer 가 슬라이드(transform) 애니메이션 · 배경 클릭/ESC 닫기 · 포커스 가두기를 처리합니다.
 *
 * Props:
 * @param {boolean} isOpen - 메뉴 열림 여부 [Required]
 * @param {function} onClose - 메뉴를 닫을 때 실행할 함수 [Required]
 * @param {boolean} isHomePage - 홈 화면인지 여부 (섹션 이동 방식 결정) [Optional, 기본값: false]
 * @param {string} activeSectionId - 현재 보이는 홈 섹션 id [Optional, 기본값: '']
 * @param {function} onSectionClick - 홈 화면에서 섹션 클릭 시 실행할 함수 (id 를 인자로 받음) [Required]
 * @param {function} onNavClick - 페이지 메뉴 클릭 처리 함수를 만드는 함수 (item → 클릭 핸들러) [Required]
 *
 * Example usage:
 * <MobileNavDrawer isOpen={ isMenuOpen } onClose={ closeMenu } isHomePage onSectionClick={ goToSection } onNavClick={ handleNavClick } />
 */
function MobileNavDrawer({ isOpen, onClose, isHomePage = false, activeSectionId = '', onSectionClick, onNavClick }) {
  const { pathname } = useLocation();

  return (
    <Drawer
      id="mobile-nav-drawer"
      anchor="right"
      open={ isOpen }
      onClose={ onClose }
      slotProps={{
        paper: {
          sx: { width: { xs: '78vw', sm: 320 }, maxWidth: 320, bgcolor: NAV_NAVY, color: '#FFFFFF' },
        },
      }}
    >
      <Box component="nav" aria-label="모바일 메뉴" sx={{ display: 'flex', flexDirection: 'column', height: '100%', pt: 9, pb: 3 }}>
        <Box sx={ groupTitleSx }>페이지</Box>
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
          {PAGE_ITEMS.map((item) => {
            const isActive = isNavItemActive(item, pathname, activeSectionId);
            const handleClick = onNavClick(item);
            return (
              <Box component="li" key={ item.to }>
                <Box
                  component={ RouterLink }
                  to={ item.to }
                  aria-current={ isActive ? 'page' : undefined }
                  onClick={ (event) => {
                    handleClick(event);
                    onClose();
                  } }
                  sx={{ ...linkSx, ...(isActive ? activeSx : {}) }}
                >
                  {item.label}
                </Box>
              </Box>
            );
          })}
        </Box>

        <Box sx={{ ...groupTitleSx, mt: 3 }}>홈 섹션 바로가기</Box>
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
          {SECTION_ITEMS.map((item) => {
            const isActive = isHomePage && item.id === activeSectionId;
            return (
              <Box component="li" key={ item.id }>
                <Box
                  component={ RouterLink }
                  to={ `/#${item.id}` }
                  aria-current={ isActive ? 'location' : undefined }
                  onClick={ (event) => {
                    /** 홈에서는 페이지 이동 없이 부드럽게 스크롤, 다른 페이지에서는 /#id 로 이동 */
                    if (isHomePage) {
                      event.preventDefault();
                      onSectionClick(item.id);
                    }
                    onClose();
                  } }
                  sx={{ ...linkSx, display: 'flex', alignItems: 'baseline', gap: 1.25, fontSize: '0.9375rem', pl: 4, ...(isActive ? activeSx : {}) }}
                >
                  <Box
                    component="span"
                    aria-hidden="true"
                    sx={{
                      fontFamily: '"JetBrains Mono", Consolas, monospace',
                      fontSize: '0.75rem',
                      color: isActive ? 'var(--color-accent-on-navy)' : 'rgba(255, 255, 255, 0.4)',
                    }}
                  >
                    {item.number}
                  </Box>
                  {item.label}
                </Box>
              </Box>
            );
          })}
        </Box>

        <Box sx={{ mt: 'auto', px: 2, pt: 2, borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <SnsLinks color="#FFFFFF" />
        </Box>
      </Box>
    </Drawer>
  );
}

export default MobileNavDrawer;
