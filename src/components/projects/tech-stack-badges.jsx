import Box from '@mui/material/Box';

/**
 * TechStackBadges 컴포넌트
 *
 * 기술 스택을 뱃지 형태로 나열합니다. 마우스를 올리면 살짝 떠오르며 연두색으로 빛납니다.
 *
 * Props:
 * @param {string[]} items - 기술 스택 이름 목록 [Required]
 * @param {boolean} isCompact - 작은 크기 뱃지 사용 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <TechStackBadges items={ ['React', 'Supabase'] } isCompact />
 */
function TechStackBadges({ items, isCompact = false }) {
  if (!items?.length) return null;

  return (
    <Box
      component="ul"
      aria-label="기술 스택"
      sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, m: 0, p: 0, listStyle: 'none' }}
    >
      {items.map((item) => (
        <Box
          component="li"
          key={ item }
          sx={{
            px: isCompact ? 1 : 1.25,
            py: 0.25,
            borderRadius: 10,
            border: '1px solid var(--color-border)',
            bgcolor: 'var(--color-bg-secondary)',
            color: 'var(--color-text-secondary)',
            fontSize: isCompact ? '0.72rem' : '0.8rem',
            fontWeight: 600,
            lineHeight: 1.6,
            whiteSpace: 'nowrap',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease, color 0.2s ease',
            '@media (hover: hover)': {
              '&:hover': {
                transform: 'translateY(-2px)',
                borderColor: 'var(--color-primary)',
                color: 'var(--color-text-primary)',
                boxShadow: '0 0 12px rgba(112, 181, 31, 0.45)',
              },
            },
          }}
        >
          {item}
        </Box>
      ))}
    </Box>
  );
}

export default TechStackBadges;
