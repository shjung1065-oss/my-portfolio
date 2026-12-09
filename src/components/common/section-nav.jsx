import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import { SECTION_ITEMS, SECTION_NAV_HEIGHT } from '../../utils/nav-items.js';

/**
 * SectionNav 컴포넌트
 *
 * 홈 화면에서 헤더 아래에 붙는 섹션 바로가기 줄입니다. (태블릿·데스크톱)
 * 위쪽 페이지 메뉴와 헷갈리지 않도록 앞에 '↓ 바로가기' 표시를, 각 항목에 섹션 번호(02 ~ 05)를 붙입니다.
 * 번호는 홈 섹션 배지(SECTION 02 …)와 같습니다. 현재 보고 있는 섹션은 Primary 색 밑줄로 표시합니다.
 *
 * Props:
 * @param {string} activeId - 현재 보이는 섹션 id [Optional, 기본값: '']
 * @param {function} onSectionClick - 섹션 클릭 시 실행할 함수 (id 를 인자로 받음) [Required]
 *
 * Example usage:
 * <SectionNav activeId={ activeId } onSectionClick={ handleSectionClick } />
 */
function SectionNav({ activeId = '', onSectionClick }) {
  return (
    <Box sx={{ display: { xs: 'none', sm: 'block' }, borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
      <Container maxWidth="md" sx={{ display: 'flex', alignItems: 'stretch', px: { xs: 2, md: 3 } }}>
        {/* 페이지 메뉴와 구분되도록 '바로가기' 표시 */}
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            pr: 1.5,
            mr: 0.5,
            color: 'rgba(255, 255, 255, 0.45)',
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            whiteSpace: 'nowrap',
            borderRight: '1px solid rgba(255, 255, 255, 0.12)',
            my: 1.25,
          }}
        >
          <Box component="span" sx={{ fontSize: '0.85rem', lineHeight: 1 }}>↓</Box>
          바로가기
        </Box>
        <Box
          component="ul"
          aria-label="홈 섹션 바로가기"
          sx={{ display: 'flex', gap: 0.5, height: SECTION_NAV_HEIGHT, alignItems: 'stretch', listStyle: 'none', m: 0, p: 0 }}
        >
          {SECTION_ITEMS.map((item) => {
            const isActive = item.id === activeId;
            return (
              <Box component="li" key={ item.id } sx={{ display: 'flex' }}>
                <Box
                  component="a"
                  href={ `#${item.id}` }
                  aria-current={ isActive ? 'location' : undefined }
                  onClick={ (event) => {
                    event.preventDefault();
                    onSectionClick(item.id);
                  } }
                  sx={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.75,
                    px: 1.5,
                    color: isActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.6)',
                    fontSize: '0.8125rem',
                    fontWeight: isActive ? 700 : 500,
                    letterSpacing: '0.02em',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease',
                    '&:hover': { color: '#FFFFFF' },
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      left: 12,
                      right: 12,
                      bottom: 0,
                      height: 2,
                      bgcolor: 'var(--color-primary)',
                      transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                      transition: 'transform 0.25s ease',
                    },
                  }}
                >
                  {/* 홈 섹션 배지(SECTION 02 …)와 같은 번호 */}
                  <Box
                    component="span"
                    aria-hidden="true"
                    sx={{
                      fontFamily: '"JetBrains Mono", Consolas, monospace',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      color: isActive ? 'var(--color-accent-on-navy)' : 'rgba(255, 255, 255, 0.4)',
                      transition: 'color 0.2s ease',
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
      </Container>
    </Box>
  );
}

export default SectionNav;
