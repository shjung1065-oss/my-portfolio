import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

import { MAX_LEVEL, SKILL_LEVELS } from '../../utils/skill-tree-data.js';

/**
 * SkillLevelBar 컴포넌트
 *
 * 3단계 숙련도를 프로그레스 바로 보여줍니다. 처음 그려질 때 0에서 채워지는 애니메이션이 있습니다.
 * 바 위에 단계 구분선을 그어 '몇 단계 중 몇 단계'인지 한눈에 보이게 합니다.
 *
 * Props:
 * @param {number} level - 숙련도 단계 (1 ~ 3) [Required]
 * @param {boolean} isCompact - 작은 크기(노드 카드용) 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <SkillLevelBar level={ 2 } isCompact />
 */
function SkillLevelBar({ level, isCompact = false }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => setValue((level / MAX_LEVEL) * 100));
    return () => cancelAnimationFrame(frameId);
  }, [level]);

  const barHeight = isCompact ? 6 : 10;

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ position: 'relative' }}>
        <LinearProgress
          variant="determinate"
          value={ value }
          aria-label={ `숙련도 ${level}단계 중 ${MAX_LEVEL}단계: ${SKILL_LEVELS[level]}` }
          sx={{
            height: barHeight,
            borderRadius: barHeight / 2,
            bgcolor: 'var(--color-border)',
            '& .MuiLinearProgress-bar': {
              borderRadius: barHeight / 2,
              bgcolor: level === MAX_LEVEL ? 'var(--color-secondary)' : 'var(--color-primary)',
              transition: 'transform 0.8s ease-out',
            },
            '@media (prefers-reduced-motion: reduce)': {
              '& .MuiLinearProgress-bar': { transition: 'none' },
            },
          }}
        />
        {/* 단계 구분선 */}
        {[1, 2].map((step) => (
          <Box
            key={ step }
            aria-hidden="true"
            sx={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${(step / MAX_LEVEL) * 100}%`,
              width: 2,
              bgcolor: 'var(--color-bg-primary)',
            }}
          />
        ))}
      </Box>
      <Box
        component="span"
        sx={{
          display: 'block',
          mt: isCompact ? 0.5 : 0.75,
          color: 'var(--color-text-secondary)',
          fontSize: isCompact ? '0.7rem' : '0.85rem',
          fontWeight: 600,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {SKILL_LEVELS[level]}
      </Box>
    </Box>
  );
}

export default SkillLevelBar;
