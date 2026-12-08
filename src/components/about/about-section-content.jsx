import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';

/**
 * AboutSectionContent 컴포넌트
 *
 * 콘텐츠 섹션 하나의 본문과 '홈에도 표시' 배지를 보여줍니다.
 * 탭(PC)과 아코디언(모바일)에서 같은 본문을 공유하기 위해 분리했습니다.
 *
 * Props:
 * @param {string} content - 섹션 본문 [Required]
 * @param {boolean} isShownInHome - 홈 페이지 노출 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <AboutSectionContent content="..." isShownInHome />
 */
function AboutSectionContent({ content, isShownInHome = false }) {
  return (
    <Stack spacing={ 2 } sx={{ alignItems: 'flex-start' }}>
      <Typography
        sx={{
          color: 'var(--color-text-secondary)',
          fontSize: { xs: '1rem', md: '1.125rem' },
          lineHeight: 1.6,
          whiteSpace: 'pre-line',
        }}
      >
        {content}
      </Typography>
      {isShownInHome && (
        <Chip
          icon={ <HomeOutlinedIcon /> }
          label="홈에도 표시"
          size="small"
          variant="outlined"
          sx={{
            color: 'var(--color-secondary)',
            borderColor: 'var(--color-secondary)',
            '& .MuiChip-icon': { color: 'var(--color-secondary)' },
          }}
        />
      )}
    </Stack>
  );
}

export default AboutSectionContent;
