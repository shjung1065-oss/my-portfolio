import { useEffect, useState } from 'react';

/**
 * useTypingText 훅
 *
 * 문자열을 한 글자씩 타이핑하듯 보여줍니다.
 * isDisabled 가 true 이면 (예: '동작 줄이기' 설정) 처음부터 전체 문자열을 반환합니다.
 *
 * @param {string} text - 타이핑할 문자열 [Required]
 * @param {object} options - { speed: 글자당 ms(기본 90), startDelay: 시작 지연 ms(기본 0), isDisabled: 애니메이션 끄기(기본 false) }
 * @returns {{ typedText: string, isDone: boolean }}
 *
 * Example usage:
 * const { typedText, isDone } = useTypingText('화면으로 답합니다', { startDelay: 600 });
 */
function useTypingText(text, { speed = 90, startDelay = 0, isDisabled = false } = {}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isDisabled) return undefined;

    let intervalId;
    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        setCount((prev) => {
          if (prev >= text.length) {
            clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, speed, startDelay, isDisabled]);

  const visibleCount = isDisabled ? text.length : count;

  return { typedText: text.slice(0, visibleCount), isDone: visibleCount >= text.length };
}

export default useTypingText;
