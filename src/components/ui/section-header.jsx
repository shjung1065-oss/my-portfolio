import Box from '@mui/material/Box';

/**
 * SectionHeader 컴포넌트
 *
 * 홈 섹션 공통 머리글입니다. 섹션 번호 배지 → 제목(h2) → 설명 순서로 배치합니다.
 * 배지 색 · 제목 크기 · 간격을 이 컴포넌트 한곳에서 관리해 모든 섹션이 같은 모양을 갖습니다.
 * 설명은 <div> 로 감싸므로 안에 블록 요소(줄바꿈 문단 등)를 넣어도 HTML 중첩 오류가 없습니다.
 *
 * Props:
 * @param {string} label - 섹션 번호 배지 텍스트 (예: 'SECTION 02') [Required]
 * @param {string} title - 섹션 제목 [Required]
 * @param {string} titleId - 제목 요소 id (섹션의 aria-labelledby 연결용) [Optional]
 * @param {node} description - 제목 아래 설명 [Optional]
 * @param {boolean} isLarge - 큰 제목 사용 여부 (Hero 형태 카드) [Optional, 기본값: false]
 *
 * Example usage:
 * <SectionHeader label="SECTION 04" title="Projects" titleId="projects-title" description="대표 작업물이에요." />
 */
function SectionHeader({ label, title, titleId, description, isLarge = false }) {
  return (
    <Box component="header" sx={{ mb: { xs: 2.5, md: 3 } }}>
      <Box
        component="span"
        sx={{
          display: 'inline-block',
          mb: 1.5,
          px: 1.25,
          py: 0.25,
          borderRadius: 10,
          bgcolor: 'var(--color-primary-light)',
          color: 'var(--color-text-primary)',
          fontSize: '0.75rem',
          fontWeight: 700,
          letterSpacing: '0.08em',
        }}
      >
        {label}
      </Box>
      <Box
        component="h2"
        id={ titleId }
        sx={{
          m: 0,
          color: 'var(--color-text-primary)',
          fontWeight: 700,
          fontSize: isLarge ? { xs: '2rem', md: '3rem' } : { xs: '1.375rem', md: '1.75rem' },
          lineHeight: 1.2,
        }}
      >
        {title}
      </Box>
      {description && (
        <Box
          sx={{
            mt: 1.25,
            color: 'var(--color-text-secondary)',
            fontSize: { xs: '0.95rem', md: '1rem' },
            lineHeight: 1.6,
          }}
        >
          {description}
        </Box>
      )}
    </Box>
  );
}

export default SectionHeader;
