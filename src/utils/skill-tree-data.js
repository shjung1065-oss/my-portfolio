/**
 * Skill Tree 데이터
 *
 * - 숙련도는 % 대신 3단계로 표시합니다. (초보 단계에서 % 는 기준이 모호하기 때문)
 * - projectIds: 이 기술을 사용한 프로젝트 id 목록 (Supabase projects 테이블 id, 개수 = 사용 프로젝트 수)
 *   React · Supabase 는 tech_stack 기준, HTML · CSS · JavaScript 는 두 프로젝트 모두 React 웹앱이라 포함했습니다.
 * - TODO: HTML · CSS · JavaScript · Node.js 의 level · canDo 는 기획서 초안 값입니다. 실제 경험에 맞게 확인해 주세요.
 */

export const TOTAL_PROJECTS = 2;

export const SKILL_LEVELS = {
  1: '배우는 중',
  2: '써 봤어요',
  3: '프로젝트에 적용했어요',
};

export const MAX_LEVEL = 3;

export const SKILLS = {
  html: {
    id: 'html',
    name: 'HTML',
    category: '기초',
    level: 3,
    projectIds: [1, 2],
    canDo: [
      '의미에 맞는 태그(header, nav, section)로 구조 잡기',
      '스크린리더도 읽을 수 있는 접근성 있는 마크업',
    ],
  },
  css: {
    id: 'css',
    name: 'CSS',
    category: '기초',
    level: 3,
    projectIds: [1, 2],
    canDo: [
      'Flex · Grid로 반응형 카드 레이아웃 만들기',
      'transition · keyframes로 부드러운 애니메이션 넣기',
    ],
  },
  javascript: {
    id: 'javascript',
    name: 'JavaScript',
    category: '언어',
    level: 2,
    projectIds: [1, 2],
    canDo: [
      'DOM 조작과 클릭 · 스크롤 이벤트 처리',
      '폼 입력값 검증과 간단한 인터랙션 구현',
    ],
  },
  react: {
    id: 'react',
    name: 'React',
    category: '프레임워크',
    level: 3,
    projectIds: [1, 2],
    canDo: [
      '컴포넌트로 화면을 나누고 props로 데이터 전달',
      'useState로 상태 관리, MUI로 반응형 UI 구성',
    ],
  },
  nodejs: {
    id: 'nodejs',
    name: 'Node.js',
    category: '서버',
    level: 1,
    projectIds: [],
    canDo: [
      'npm으로 패키지 설치와 개발 서버 실행',
      '간단한 서버와 API 만들기를 공부하는 중',
    ],
  },
  supabase: {
    id: 'supabase',
    name: 'Supabase',
    category: '데이터베이스',
    level: 3,
    projectIds: [1, 2],
    canDo: [
      'Supabase(PostgreSQL)에 데이터를 저장하고 조회하는 웹앱 만들기',
      'React 화면과 데이터베이스를 연결해 목록 · 상세 보여주기',
    ],
  },
};

/**
 * 트리 모양 (위 → 아래 학습 순서)
 * HTML · CSS → JavaScript → React · Node.js → Supabase
 */
export const TREE_ROWS = [
  ['html', 'css'],
  ['javascript'],
  ['react', 'nodejs'],
  ['supabase'],
];

/** 카드 표시 순서 (배운 순서대로 펼침) */
export const SKILL_ORDER = TREE_ROWS.flat();

/**
 * 프로젝트 id → 제목 (상세 팝업의 '사용한 프로젝트' 링크용)
 * TODO: Supabase projects 테이블의 제목이 바뀌면 함께 바꿔 주세요.
 */
export const PROJECT_TITLES = {
  1: '홈베이킹',
  2: '제주도 여행',
};

/**
 * 기술의 학습 단계와 앞뒤로 이어진 기술을 구한다.
 * @param {string} skillId - 기술 id
 * @returns {{ step: number, totalSteps: number, prevIds: string[], nextIds: string[] }}
 */
export function getSkillStep(skillId) {
  const rowIndex = TREE_ROWS.findIndex((row) => row.includes(skillId));
  return {
    step: rowIndex + 1,
    totalSteps: TREE_ROWS.length,
    prevIds: TREE_ROWS[rowIndex - 1] ?? [],
    nextIds: TREE_ROWS[rowIndex + 1] ?? [],
  };
}
