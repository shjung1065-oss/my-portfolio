/**
 * About Me 페이지 데이터
 *
 * - basicInfo: 상단 기본 정보 카드에 표시되는 정보
 * - sections: 탭(PC) / 아코디언(모바일)으로 보여 줄 콘텐츠 섹션
 *   - showInHome: true 이면 홈 페이지의 About Me 섹션에도 노출할 수 있는 섹션
 */
export const aboutMeData = {
  basicInfo: {
    name: '정세희',
    education: '안양대학교 영어과',
    major: '영어',
    experience: '신입',
    photo: '', // 사진 경로를 넣으면 이니셜 대신 사진이 표시됩니다. (예: '/profile.jpg')
  },
  sections: [
    {
      id: 'dev-story',
      title: '나의 개발 스토리',
      content: '나의 개발 스토리는 성장과 잠재력의 발견을 위함입니다.',
      showInHome: true,
    },
    {
      id: 'philosophy',
      title: '개발 철학',
      content: '개발할 때 중요하게 생각하는 가치나 원칙은 직관적이고 단순하며 매력적이어야 한다.',
      showInHome: true,
    },
    {
      id: 'personal',
      title: '개인적인 이야기',
      content: '나의 취미는 홈베이킹으로 유행하는 빵을 만들기를 좋아함',
      showInHome: false,
    },
  ],
};
