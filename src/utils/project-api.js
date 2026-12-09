import { supabase } from '../lib/supabase.js';

/**
 * Projects 탭에서 사용하는 컬럼
 * - thumbnail_url 은 DB 생성 컬럼: 'https://image.thum.io/get/' + detail_url (별도 스토리지 없음)
 * - cover_image_url 이 있으면 thum.io 캡처 대신 외부 커버 사진 사용 (로그인이 필요한 사이트 등)
 * - cover_emoji 는 커버 제목 옆 이모지 · 커버 사진 실패 시 이모지 커버로 사용
 */
const PROJECT_COLUMNS = 'id, title, description, tech_stack, detail_url, thumbnail_url, cover_image_url, cover_emoji, github_url, contribution, sort_order';

/**
 * 상세 페이지에서만 쓰는 컬럼 (목록에는 불필요해 따로 가져옴)
 * - period: 개발 기간 / role: 맡은 역할
 * - problem → solution: 해결하려던 문제와 해결 방법
 * - features: 주요 기능 목록 / learnings: 고민한 점 · 배운 점 목록
 */
const PROJECT_DETAIL_COLUMNS = `${PROJECT_COLUMNS}, period, role, problem, solution, features, learnings`;

/**
 * 게시된(is_published) 프로젝트를 표시 순서대로 가져옵니다.
 * (비공개 프로젝트는 RLS 정책으로 조회되지 않음)
 * @returns {Promise<Array>}
 */
export async function fetchProjects() {
  const { data, error } = await supabase
    .from('projects')
    .select(PROJECT_COLUMNS)
    .order('sort_order', { ascending: true })
    .order('id', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

/**
 * 프로젝트 한 건을 가져옵니다.
 * @param {number} id
 * @returns {Promise<object | null>} 없으면 null
 */
export async function fetchProject(id) {
  const { data, error } = await supabase
    .from('projects')
    .select(PROJECT_DETAIL_COLUMNS)
    .eq('id', id)
    .maybeSingle();
  if (error) throw error;
  return data;
}
