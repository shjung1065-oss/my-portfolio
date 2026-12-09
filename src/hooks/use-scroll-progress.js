import { useEffect, useRef, useState } from 'react';

/**
 * useScrollProgress 훅
 *
 * 페이지를 얼마나 읽었는지 0 ~ 1 사이 값으로 돌려줍니다.
 * scroll · resize 이벤트를 requestAnimationFrame 으로 묶어 프레임당 한 번만 계산합니다.
 * 페이지 이동처럼 문서 높이가 바뀌는 경우를 위해 deps 가 바뀌면 다시 계산합니다.
 *
 * @param {Array} deps - 바뀌면 진행률을 다시 계산할 값 목록 (예: [pathname]) [Optional, 기본값: []]
 * @returns {number} 0(맨 위) ~ 1(맨 아래)
 *
 * Example usage:
 * const progress = useScrollProgress([pathname]);
 */
function useScrollProgress(deps = []) {
  const [progress, setProgress] = useState(0);
  const frameRef = useRef(0);

  useEffect(() => {
    const update = () => {
      frameRef.current = 0;
      const { scrollHeight, clientHeight } = document.documentElement;
      const scrollable = scrollHeight - clientHeight;
      const next = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
      setProgress(next);
    };

    const handleChange = () => {
      if (frameRef.current) return;
      frameRef.current = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', handleChange, { passive: true });
    window.addEventListener('resize', handleChange);
    return () => {
      window.removeEventListener('scroll', handleChange);
      window.removeEventListener('resize', handleChange);
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return progress;
}

export default useScrollProgress;
