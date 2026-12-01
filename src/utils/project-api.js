import { supabase } from '../lib/supabase.js';

/**
 * Projects 탭에서 사용하는 컬럼
 * - thumbnail_url 은 DB 생성 컬럼: 'https://image.thum.io/get/' + detail_url (별도 스토리지 없음)
 * - cover_image_url 이 있으면 thum.io 캡처 대신 외부 커버 사진 사용 (로그인이 필요한 사이트 등)
 * - cover_emoji 는 커버 제목 옆 이모지 · 커버 사진 실패 시 이모지 커버로 사용
 */
const PROJECT_COLUMNS = 'id, title, description, tech_stack, detail_url, thumbnail_url, cover_image_url, cover_emoji, github_url, contribution, sort_order';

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
    .select(PROJECT_COLUMNS)
    .eq('id', id)
    .maybeSingle();
  if (error) throw error;
  return data;
}
