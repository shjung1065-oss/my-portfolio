import { useEffect, useState } from 'react';

import { fetchProjects } from '../utils/project-api.js';

/**
 * useProjects 훅
 *
 * Supabase projects 테이블에서 공개된 프로젝트 목록을 불러옵니다.
 * 실패하면 hasError 가 true 가 되고, reload() 로 다시 불러올 수 있습니다.
 *
 * @returns {{ projects: Array, isLoading: boolean, hasError: boolean, reload: function }}
 *
 * Example usage:
 * const { projects, isLoading, hasError, reload } = useProjects();
 */
function useProjects() {
  const [reloadKey, setReloadKey] = useState(0);
  const [response, setResponse] = useState({ key: null, projects: [], hasError: false });

  useEffect(() => {
    let isActive = true;
    fetchProjects()
      .then((projects) => {
        if (isActive) setResponse({ key: reloadKey, projects, hasError: false });
      })
      .catch(() => {
        if (isActive) setResponse({ key: reloadKey, projects: [], hasError: true });
      });
    return () => { isActive = false; };
  }, [reloadKey]);

  return {
    projects: response.projects,
    isLoading: response.key !== reloadKey,
    hasError: response.hasError,
    reload: () => setReloadKey((key) => key + 1),
  };
}

export default useProjects;
