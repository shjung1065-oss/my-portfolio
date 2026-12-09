import Box from '@mui/material/Box';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import PieChartOutlinedIcon from '@mui/icons-material/PieChartOutlined';

/**
 * ProjectMetaList 컴포넌트
 *
 * 프로젝트 기본 정보(기간 · 역할 · 기여도)를 아이콘과 함께 한 줄(모바일: 세로)로 보여줍니다.
 * 의미에 맞게 <dl>(용어 · 설명 목록)로 마크업하며, 값이 없는 항목은 숨깁니다.
 *
 * Props:
 * @param {string} period - 개발 기간 [Optional]
 * @param {string} role - 맡은 역할 [Optional]
 * @param {number} contribution - 기여도(%) [Optional]
 *
 * Example usage:
 * <ProjectMetaList period="2026.11" role="1인 개발" contribution={ 100 } />
 */
function ProjectMetaList({ period, role, contribution }) {
  const items = [
    { label: '기간', value: period, icon: CalendarMonthOutlinedIcon },
    { label: '역할', value: role, icon: BadgeOutlinedIcon },
    { label: '기여도', value: contribution != null ? `${contribution}%` : '', icon: PieChartOutlinedIcon },
  ].filter((item) => item.value);

  if (items.length === 0) return null;

  return (
    <Box
      component="dl"
      sx={{
        m: 0,
        p: { xs: 2, md: 2.5 },
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        flexWrap: 'wrap',
        gap: { xs: 1.25, md: 3 },
        borderRadius: 2,
        border: '1px solid var(--color-border)',
        bgcolor: 'var(--color-bg-secondary)',
      }}
    >
      {items.map(({ label, value, icon: Icon }) => (
        <Box key={ label } sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, minWidth: 0 }}>
          <Icon aria-hidden="true" sx={{ mt: '0.1em', fontSize: 20, color: 'var(--color-secondary)' }} />
          <Box component="dt" sx={{ flexShrink: 0, color: 'var(--color-text-primary)', fontWeight: 700, fontSize: '0.95rem' }}>
            {label}
          </Box>
          <Box component="dd" sx={{ m: 0, color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.5 }}>
            {value}
          </Box>
        </Box>
      ))}
    </Box>
  );
}

export default ProjectMetaList;
