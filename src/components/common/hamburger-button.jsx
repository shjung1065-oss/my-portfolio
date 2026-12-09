import ButtonBase from '@mui/material/ButtonBase';
import Box from '@mui/material/Box';

/** 세 줄의 위치(px): 가운데 줄 기준 위·아래로 7px */
const LINE_OFFSET = 7;

/**
 * HamburgerButton 컴포넌트
 *
 * 세 줄(≡) 아이콘이 열리면 X 로 바뀌는 메뉴 버튼입니다.
 * 위·아래 줄은 transform(translate + rotate), 가운데 줄은 scaleX 로 사라져 부드럽게 전환됩니다.
 *
 * Props:
 * @param {boolean} isOpen - 메뉴가 열려 있는지 여부 [Required]
 * @param {function} onClick - 버튼 클릭 시 실행할 함수 [Required]
 * @param {string} controlsId - 열고 닫는 메뉴의 id (aria-controls) [Optional, 기본값: 'mobile-nav-drawer']
 *
 * Example usage:
 * <HamburgerButton isOpen={ isMenuOpen } onClick={ toggleMenu } />
 */
function HamburgerButton({ isOpen, onClick, controlsId = 'mobile-nav-drawer' }) {
  const lineSx = {
    position: 'absolute',
    left: 0,
    width: '100%',
    height: 2,
    borderRadius: 1,
    bgcolor: '#FFFFFF',
    transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease',
  };

  return (
    <ButtonBase
      onClick={ onClick }
      aria-label={ isOpen ? '메뉴 닫기' : '메뉴 열기' }
      aria-expanded={ isOpen }
      aria-controls={ controlsId }
      sx={{
        width: 44,
        height: 44,
        borderRadius: '50%',
        '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.08)' },
        '&.Mui-focusVisible': { outline: '2px solid var(--color-primary)', outlineOffset: 2 },
      }}
    >
      <Box component="span" aria-hidden="true" sx={{ position: 'relative', width: 22, height: 16, display: 'block' }}>
        <Box
          component="span"
          sx={{ ...lineSx, top: 0, transform: isOpen ? `translateY(${LINE_OFFSET}px) rotate(45deg)` : 'none' }}
        />
        <Box
          component="span"
          sx={{ ...lineSx, top: LINE_OFFSET, opacity: isOpen ? 0 : 1, transform: isOpen ? 'scaleX(0)' : 'scaleX(1)' }}
        />
        <Box
          component="span"
          sx={{ ...lineSx, top: LINE_OFFSET * 2, transform: isOpen ? `translateY(-${LINE_OFFSET}px) rotate(-45deg)` : 'none' }}
        />
      </Box>
    </ButtonBase>
  );
}

export default HamburgerButton;
