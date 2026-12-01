import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Skeleton from '@mui/material/Skeleton';

/**
 * ProjectCardSkeleton 컴포넌트
 *
 * 프로젝트 목록을 불러오는 동안 카드 자리를 미리 잡아 화면이 흔들리지 않게 합니다.
 *
 * Props:
 * @param {boolean} isFeatured - 상단 대표 카드 크기 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <ProjectCardSkeleton isFeatured />
 */
function ProjectCardSkeleton({ isFeatured = false }) {
  return (
    <Card
      elevation={ 0 }
      aria-hidden="true"
      sx={{
        width: '100%',
        maxWidth: isFeatured ? 640 : 380,
        mx: 'auto',
        border: '1px solid var(--color-border)',
        borderRadius: 3,
        bgcolor: 'var(--color-bg-primary)',
      }}
    >
      <Skeleton variant="rectangular" animation="wave" sx={{ width: '100%', height: 'auto', aspectRatio: '16 / 9' }} />
      <Box sx={{ p: isFeatured ? 3 : 2 }}>
        <Skeleton width="60%" height={ isFeatured ? 34 : 28 } />
        <Skeleton width="90%" />
        <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
          <Skeleton variant="rounded" width={ 56 } height={ 22 } />
          <Skeleton variant="rounded" width={ 64 } height={ 22 } />
          <Skeleton variant="rounded" width={ 48 } height={ 22 } />
        </Box>
      </Box>
    </Card>
  );
}

export default ProjectCardSkeleton;
