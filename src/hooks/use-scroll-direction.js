import { useEffect, useRef, useState } from 'react';

/**
 * useScrollDirection 훅
 *
 * 스크롤 방향을 보고 헤더를 숨길지 결정합니다.
 * - 아래로 스크롤하면 숨김, 위로 스크롤하면 다시 표시
 * - 페이지 맨 위(offset 이내)에서는 항상 표시
 * - 작은 흔들림(threshold 미만)은 무시해 헤더가 깜빡이지 않도록 함
 * - scroll 이벤트는 requestAnimationFrame 으로 묶어 프레임당 한 번만 계산
 *
 * @param {object} options
 * @param {number} options.threshold - 방향 전환으로 인정할 최소 이동량(px) [Optional, 기본값: 8]
 * @param {number} options.offset - 이 높이 이전까지는 항상 표시(px) [Optional, 기본값: 64]
 * @param {boolean} options.isLocked - true 면 숨기지 않음 (예: 모바일 메뉴 열림) [Optional, 기본값: false]
 * @returns {{ isHidden: boolean }}
 *
 * Example usage:
 * const { isHidden } = useScrollDirection({ isLocked: isMenuOpen });
 */
function useScrollDirection({ threshold = 8, offset = 64, isLocked = false } = {}) {
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollYRef = useRef(0);
  const frameRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const update = () => {
      frameRef.current = 0;
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;

      if (currentY <= offset) {
        setIsHidden(false);
      } else if (Math.abs(delta) >= threshold) {
        setIsHidden(delta > 0);
      } else {
        return;
      }
      lastScrollYRef.current = currentY;
    };

    const handleScroll = () => {
      if (frameRef.current) return;
      frameRef.current = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    };
  }, [threshold, offset]);

  return { isHidden: isLocked ? false : isHidden };
}

export default useScrollDirection;
