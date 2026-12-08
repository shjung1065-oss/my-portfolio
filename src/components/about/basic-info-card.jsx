import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import WorkHistoryOutlinedIcon from '@mui/icons-material/WorkHistoryOutlined';

/**
 * BasicInfoCard 컴포넌트
 *
 * About Me 페이지 상단에 이름·학력·전공·경력을 카드 형태로 보여줍니다.
 * 모바일에서는 세로로, 태블릿 이상에서는 사진과 정보가 가로로 배치됩니다.
 *
 * Props:
 * @param {object} basicInfo - { name, education, major, experience, photo } [Required]
 *
 * Example usage:
 * <BasicInfoCard basicInfo={ aboutMeData.basicInfo } />
 */
function BasicInfoCard({ basicInfo }) {
  const { name, education, major, experience, photo } = basicInfo;

  const infoItems = [
    { label: '학력', value: education, icon: <SchoolOutlinedIcon fontSize="small" /> },
    { label: '전공', value: major, icon: <MenuBookOutlinedIcon fontSize="small" /> },
    { label: '경력', value: experience, icon: <WorkHistoryOutlinedIcon fontSize="small" /> },
  ];

  return (
    <Card
      component="section"
      aria-label="기본 정보"
      elevation={ 0 }
      sx={{
        bgcolor: 'var(--color-bg-secondary)',
        border: '1px solid var(--color-border)',
        borderRadius: 3,
      }}
    >
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={{ xs: 2.5, sm: 4 }}
          sx={{ alignItems: 'center' }}
        >
          <Avatar
            src={ photo || undefined }
            alt={ `${name} 프로필 사진` }
            sx={{
              width: { xs: 96, md: 120 },
              height: { xs: 96, md: 120 },
              bgcolor: 'var(--color-primary)',
              color: 'var(--color-on-primary)',
              fontSize: { xs: '2.25rem', md: '2.75rem' },
              fontWeight: 700,
            }}
          >
            {name.charAt(0)}
          </Avatar>

          <Box sx={{ flex: 1, width: '100%', textAlign: { xs: 'center', sm: 'left' } }}>
            <Typography
              component="h1"
              sx={{
                mb: 2,
                color: 'var(--color-text-primary)',
                fontWeight: 700,
                fontSize: { xs: '1.75rem', md: '2.25rem' },
                lineHeight: 1.2,
              }}
            >
              {name}
            </Typography>

            <Box
              component="dl"
              sx={{
                m: 0,
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
                gap: { xs: 1.25, md: 2 },
              }}
            >
              {infoItems.map((item) => (
                <Stack
                  key={ item.label }
                  direction="row"
                  spacing={ 1 }
                  sx={{
                    alignItems: 'center',
                    justifyContent: { xs: 'center', sm: 'flex-start' },
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  <Box sx={{ display: 'flex', color: 'var(--color-secondary)' }}>{item.icon}</Box>
                  <Typography component="dt" sx={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
                    {item.label}
                  </Typography>
                  <Typography component="dd" sx={{ m: 0 }}>
                    {item.value}
                  </Typography>
                </Stack>
              ))}
            </Box>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default BasicInfoCard;
