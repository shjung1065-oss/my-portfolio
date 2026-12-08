import Box from '@mui/material/Box';

const LINE = 2;
const LINE_COLOR = 'var(--color-text-muted)';

/** 선 하나 (위치·크기를 받아 절대 배치) */
const lineStyle = (position) => ({
  position: 'absolute',
  bgcolor: LINE_COLOR,
  opacity: 0.6,
  borderRadius: 1,
  ...position,
});

/**
 * BranchConnector 컴포넌트
 *
 * Skill Tree 의 줄과 줄 사이를 잇는 가지 선입니다. (장식용, 스크린리더에서 숨김)
 * - isMerge = true : 위쪽 두 노드(25% · 75%) → 아래 가운데 노드로 모이는 모양
 * - isMerge = false: 위쪽 가운데 노드 → 아래 두 노드(25% · 75%)로 갈라지는 모양
 *
 * Props:
 * @param {boolean} isMerge - 모이는 모양 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <BranchConnector isMerge />
 */
function BranchConnector({ isMerge = false }) {
  const half = `calc(50% - ${LINE / 2}px)`;
  const sideTop = isMerge ? 0 : '50%';
  const centerTop = isMerge ? '50%' : 0;

  return (
    <Box aria-hidden="true" sx={{ position: 'relative', height: { xs: 24, md: 32 } }}>
      {/* 양쪽 세로선 */}
      <Box sx={ lineStyle({ top: sideTop, left: `calc(25% - ${LINE / 2}px)`, width: LINE, height: '50%' }) } />
      <Box sx={ lineStyle({ top: sideTop, left: `calc(75% - ${LINE / 2}px)`, width: LINE, height: '50%' }) } />
      {/* 가로선 */}
      <Box sx={ lineStyle({ top: half, left: '25%', width: '50%', height: LINE }) } />
      {/* 가운데 세로선 */}
      <Box sx={ lineStyle({ top: centerTop, left: half, width: LINE, height: '50%' }) } />
    </Box>
  );
}

export default BranchConnector;
