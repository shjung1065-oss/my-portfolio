import { useEffect, useRef, useState } from 'react';

/**
 * useActiveSection 훅
 *
 * Intersection Observer 로 지금 화면 가운데에 걸친 섹션의 id 를 알려줍니다. (스크롤 스파이)
 * 화면 위쪽 35% ~ 아래쪽 60% 를 잘라낸 얇은 띠에 들어온 섹션을 '현재 섹션'으로 봅니다.
 *
 * @param {string[]} ids - 관찰할 섹션 id 목록 [Required]
 * @param {boolean} isEnabled - false 면 관찰하지 않음 (홈이 아닌 페이지 등) [Optional, 기본값: true]
 * @returns {string} 현재 보이는 섹션 id (없으면 빈 문자열)
 *
 * Example usage:
 * const activeId = useActiveSection(['about', 'skills', 'projects'], isHomePage);
 */
function useActiveSection(ids, isEnabled = true) {
  const [activeId, setActiveId] = useState('');
  const visibleRef = useRef(new Set());
  const idsKey = ids.join(',');

  useEffect(() => {
    const visible = visibleRef.current;
    visible.clear();

    if (!isEnabled) {
      setActiveId('');
      return undefined;
    }

    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        /** 여러 섹션이 동시에 걸치면 문서 순서상 먼저 나오는 섹션을 선택 */
        const current = ids.find((id) => visible.has(id));
        if (current) setActiveId(current);
      },
      { rootMargin: '-35% 0px -60% 0px', threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idsKey, isEnabled]);

  return activeId;
}

export default useActiveSection;
