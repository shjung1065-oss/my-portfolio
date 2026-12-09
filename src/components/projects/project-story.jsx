import Box from '@mui/material/Box';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';

const headingSx = {
  m: 0,
  mb: 1.5,
  color: 'var(--color-text-primary)',
  fontSize: { xs: '1.1rem', md: '1.25rem' },
  fontWeight: 700,
  lineHeight: 1.3,
};

const bodySx = {
  color: 'var(--color-text-secondary)',
  fontSize: { xs: '0.95rem', md: '1rem' },
  lineHeight: 1.7,
  wordBreak: 'keep-all',
};

/** 문제 · 해결 카드 */
const storyCardSx = {
  flex: 1,
  p: { xs: 2, md: 2.5 },
  borderRadius: 2,
  border: '1px solid var(--color-border)',
  bgcolor: 'var(--color-bg-secondary)',
};

/**
 * ProjectStory 컴포넌트
 *
 * 프로젝트 상세 페이지의 이야기 영역입니다. 채용 담당자가 읽기 쉬운 순서로 보여줍니다.
 * 1. 문제 → 해결: 어떤 불편을 발견했고 어떻게 풀었는지 (두 카드를 화살표로 연결)
 * 2. 주요 기능: 체크 아이콘 목록
 * 3. 고민한 점 · 배운 점: 전구 아이콘 목록
 * 값이 없는 영역은 그리지 않으며, 모두 비어 있으면 아무것도 보여주지 않습니다.
 *
 * Props:
 * @param {string} problem - 해결하려던 문제 [Optional]
 * @param {string} solution - 해결 방법 [Optional]
 * @param {string[]} features - 주요 기능 목록 [Optional, 기본값: []]
 * @param {string[]} learnings - 고민한 점 · 배운 점 목록 [Optional, 기본값: []]
 *
 * Example usage:
 * <ProjectStory problem={ project.problem } solution={ project.solution } features={ project.features } learnings={ project.learnings } />
 */
function ProjectStory({ problem, solution, features = [], learnings = [] }) {
  const featureList = features ?? [];
  const learningList = learnings ?? [];
  const hasStory = Boolean(problem || solution);

  if (!hasStory && featureList.length === 0 && learningList.length === 0) return null;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 3.5, md: 4.5 } }}>
      {hasStory && (
        <Box component="section" aria-labelledby="project-story-title">
          <Box component="h2" id="project-story-title" sx={ headingSx }>
            문제와 해결
          </Box>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: 'stretch',
              gap: { xs: 1, md: 1.5 },
            }}
          >
            {problem && (
              <Box sx={ storyCardSx }>
                <Box sx={{ mb: 0.75, color: 'var(--color-text-muted)', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.08em' }}>
                  PROBLEM
                </Box>
                <Box sx={ bodySx }>{problem}</Box>
              </Box>
            )}
            {problem && solution && (
              <Box
                aria-hidden="true"
                sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}
              >
                <ArrowForwardIcon sx={{ transform: { xs: 'rotate(90deg)', md: 'none' } }} />
              </Box>
            )}
            {solution && (
              <Box sx={{ ...storyCardSx, borderColor: 'var(--color-primary)', bgcolor: 'var(--color-bg-primary)' }}>
                <Box sx={{ mb: 0.75, color: 'var(--color-secondary)', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.08em' }}>
                  SOLUTION
                </Box>
                <Box sx={ bodySx }>{solution}</Box>
              </Box>
            )}
          </Box>
        </Box>
      )}

      {featureList.length > 0 && (
        <Box component="section" aria-labelledby="project-features-title">
          <Box component="h2" id="project-features-title" sx={ headingSx }>
            주요 기능
          </Box>
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 1.25 }}>
            {featureList.map((feature) => (
              <Box component="li" key={ feature } sx={{ display: 'flex', gap: 1.25, ...bodySx }}>
                <CheckCircleOutlinedIcon aria-hidden="true" sx={{ flexShrink: 0, mt: '0.2em', fontSize: 20, color: 'var(--color-primary)' }} />
                {feature}
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {learningList.length > 0 && (
        <Box component="section" aria-labelledby="project-learnings-title">
          <Box component="h2" id="project-learnings-title" sx={ headingSx }>
            고민한 점 · 배운 점
          </Box>
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {learningList.map((learning) => (
              <Box
                component="li"
                key={ learning }
                sx={{
                  display: 'flex',
                  gap: 1.25,
                  p: { xs: 1.75, md: 2 },
                  borderRadius: 2,
                  borderLeft: '3px solid var(--color-primary)',
                  bgcolor: 'var(--color-bg-secondary)',
                  ...bodySx,
                }}
              >
                <LightbulbOutlinedIcon aria-hidden="true" sx={{ flexShrink: 0, mt: '0.2em', fontSize: 20, color: 'var(--color-secondary)' }} />
                {learning}
              </Box>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}

export default ProjectStory;
