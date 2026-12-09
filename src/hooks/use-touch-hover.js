import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * useTouchHover 훅
 *
 * 터치 화면에는 hover 가 없으므로, touch 이벤트로 'hover 와 같은 상태'를 만들어 줍니다.
 * 반환한 props 를 요소에 펼쳐 넣으면 손가락이 닿아 있는 동안 data-touched="true" 가 붙습니다.
 * 스타일은 utils/hover-effects.js 의 interactiveSx 가 이 속성을 hover 와 똑같이 처리합니다.
 * - 손가락을 떼면 releaseDelay(ms) 뒤에 효과가 사라짐 (짧은 탭도 효과가 보이도록)
 * - 손가락을 움직이면(스크롤) 바로 해제해 스크롤 중 카드가 들썩이지 않도록 함
 *
 * @param {object} options
 * @param {number} options.releaseDelay - 손을 뗀 뒤 효과 유지 시간(ms) [Optional, 기본값: 150]
 * @returns {object} 요소에 펼쳐 넣을 props { 'data-touched', onTouchStart, onTouchMove, onTouchEnd, onTouchCancel }
 *
 * Example usage:
 * const touchProps = useTouchHover({ releaseDelay: 400 });
 * <Card { ...touchProps } sx={ interactiveSx({ '': { transform: 'translateY(-8px)' } }) } />
 */
function useTouchHover({ releaseDelay = 150 } = {}) {
  const [isTouched, setIsTouched] = useState(false);
  const timerRef = useRef(0);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const onTouchStart = useCallback(() => {
    window.clearTimeout(timerRef.current);
    setIsTouched(true);
  }, []);

  const onTouchMove = useCallback(() => {
    window.clearTimeout(timerRef.current);
    setIsTouched(false);
  }, []);

  const release = useCallback(() => {
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setIsTouched(false), releaseDelay);
  }, [releaseDelay]);

  return {
    'data-touched': isTouched ? 'true' : undefined,
    onTouchStart,
    onTouchMove,
    onTouchEnd: release,
    onTouchCancel: release,
  };
}

export default useTouchHover;
