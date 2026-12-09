/**
 * 연락처 · SNS 정보
 * - 이 파일의 값만 바꾸면 헤더 · Hero · Contact 섹션 · 푸터에 모두 반영됩니다.
 * - SNS 를 추가하려면 SNS_LINKS 에 항목을, sns-links.jsx 의 SNS_ICONS 에 아이콘을 넣어 주세요.
 * - 전화번호는 공개하지 않습니다. 이메일은 CONTACT_EMAIL 에 넣은 주소만 공개됩니다.
 */

/**
 * 공개 이메일 주소
 * 값을 넣으면 Contact 섹션 · 푸터에 '이메일 보내기 + 주소 복사' 버튼이 나타나고,
 * 비워 두면 버튼이 숨겨지고 안내 문구는 방명록 문의로 바뀝니다.
 * ⚠️ 누구나 볼 수 있는 웹사이트에 공개되는 주소입니다.
 */
export const CONTACT_EMAIL = 'guest123@naver.com';

export const SNS_LINKS = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/shjung1065-oss' },
  { id: 'linkedin', label: 'LinkedIn', url: '' }, // TODO: LinkedIn 프로필 주소를 넣으면 헤더 · Hero · 푸터에 아이콘이 나타납니다.
];
