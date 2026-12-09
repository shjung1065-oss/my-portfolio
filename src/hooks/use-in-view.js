import { useEffect, useRef, useState } from 'react';

/**
 * 요소가 화면에 처음 들어왔는지 알려주는 훅 (한 번 보이면 계속 true)
 * 스크롤하면 카드가 차례대로 나타나는 등장 애니메이션에 사용합니다.
 *
 * @param {object} options
 * @param {number} options.threshold - 요소가 몇 % 보일 때 true 로 바꿀지 (0 ~ 1) [기본값: 0.15]
 * @returns {{ ref: object, isInView: boolean }} ref 를 관찰할 요소에 연결
 *
 * Example usage:
 * const { ref, isInView } = useInView();
 * <Box ref={ ref } sx={{ opacity: isInView ? 1 : 0 }} />
 */
function useInView({ threshold = 0.15 } = {}) {
  const ref = useRef(null);
  /** IntersectionObserver 를 지원하지 않는 브라우저는 처음부터 보이게 함 */
  const [isInView, setIsInView] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const element = ref.current;
    if (!element || isInView) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.disconnect();
      }
    }, { threshold });

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, isInView]);

  return { ref, isInView };
}

export default useInView;
