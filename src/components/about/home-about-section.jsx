import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import { aboutMeData } from '../../utils/about-me-data.js';

/**
 * HomeAboutSection 컴포넌트
 *
 * 홈 페이지의 About Me 섹션입니다.
 * about-me-data.js 의 섹션 중 showInHome 이 true 인 것만 카드로 보여주고,
 * About Me 페이지로 이동하는 '더 알아보기' 버튼을 둡니다.
 * 바깥 카드 모양은 홈의 다른 섹션(SectionCard)과 같게 맞췄습니다.
 *
 * Props:
 * @param {string} label - 상단 배지 텍스트 (예: 'SECTION 02') [Required]
 *
 * Example usage:
 * <HomeAboutSection label="SECTION 02" />
 */
function HomeAboutSection({ label }) {
  const homeSections = aboutMeData.sections.filter((section) => section.showInHome);

  return (
    <Card
      component="section"
      id="about"
      elevation={ 0 }
      sx={{
        position: 'relative',
        overflow: 'hidden',
        bgcolor: 'var(--color-bg-secondary)',
        border: '1px solid var(--color-border)',
        borderRadius: 3,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          bottom: 0,
          width: 6,
          bgcolor: 'var(--color-secondary)',
        },
      }}
    >
      <CardContent sx={{ p: { xs: 3, md: 4 }, pl: { xs: 4, md: 5 } }}>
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
        <Typography
          component="h2"
          sx={{
            mb: 2.5,
            color: 'var(--color-text-primary)',
            fontWeight: 700,
            fontSize: { xs: '1.375rem', md: '1.75rem' },
            lineHeight: 1.2,
          }}
        >
          About Me
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: `repeat(${Math.max(homeSections.length, 1)}, 1fr)` },
            gap: { xs: 1.5, md: 2 },
            mb: 3,
          }}
        >
          {homeSections.map((section) => (
            <Box
              key={ section.id }
              component="article"
              sx={{
                p: { xs: 2, md: 2.5 },
                bgcolor: 'var(--color-bg-primary)',
                border: '1px solid var(--color-border)',
                borderRadius: 2,
              }}
            >
              <Typography
                component="h3"
                sx={{ mb: 1, color: 'var(--color-text-primary)', fontWeight: 700, fontSize: { xs: '1rem', md: '1.1rem' } }}
              >
                {section.title}
              </Typography>
              <Typography sx={{ color: 'var(--color-text-secondary)', fontSize: { xs: '0.95rem', md: '1rem' }, lineHeight: 1.6 }}>
                {section.content}
              </Typography>
            </Box>
          ))}
        </Box>

        <Button
          component={ RouterLink }
          to="/about"
          variant="outlined"
          endIcon={ <ArrowForwardIcon /> }
          sx={{
            fontWeight: 700,
            color: 'var(--color-secondary)',
            borderColor: 'var(--color-secondary)',
            '&:hover': { borderColor: 'var(--color-secondary)', bgcolor: 'var(--color-primary-light)' },
          }}
        >
          더 알아보기
        </Button>
      </CardContent>
    </Card>
  );
}

export default HomeAboutSection;
