import { useState } from 'react';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import AboutSectionContent from './about-section-content.jsx';

/**
 * AboutSections 컴포넌트
 *
 * About Me 콘텐츠 섹션들을 화면 크기에 맞춰 보여줍니다.
 * - PC·태블릿(md 이상): 탭으로 한 섹션씩
 * - 모바일(md 미만): 아코디언으로 펼쳐 보기 (첫 섹션은 펼친 상태)
 *
 * Props:
 * @param {Array} sections - { id, title, content, showInHome } 배열 [Required]
 *
 * Example usage:
 * <AboutSections sections={ aboutMeData.sections } />
 */
function AboutSections({ sections }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [activeTab, setActiveTab] = useState(0);
  const [expandedId, setExpandedId] = useState(sections[0]?.id ?? false);

  const handleTabChange = (event, newIndex) => setActiveTab(newIndex);
  const handleAccordionChange = (id) => (event, isExpanded) => setExpandedId(isExpanded ? id : false);

  if (isMobile) {
    return (
      <Stack spacing={ 1.5 }>
        {sections.map((section) => (
          <Accordion
            key={ section.id }
            expanded={ expandedId === section.id }
            onChange={ handleAccordionChange(section.id) }
            disableGutters
            elevation={ 0 }
            sx={{
              bgcolor: 'var(--color-bg-secondary)',
              border: '1px solid var(--color-border)',
              borderRadius: 3,
              '&::before': { display: 'none' },
            }}
          >
            <AccordionSummary
              expandIcon={ <ExpandMoreIcon /> }
              aria-controls={ `${section.id}-content` }
              id={ `${section.id}-header` }
            >
              <Typography component="h2" sx={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
                {section.title}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ pt: 0 }}>
              <AboutSectionContent content={ section.content } isShownInHome={ section.showInHome } />
            </AccordionDetails>
          </Accordion>
        ))}
      </Stack>
    );
  }

  const activeSection = sections[activeTab];

  return (
    <Card
      elevation={ 0 }
      sx={{
        bgcolor: 'var(--color-bg-secondary)',
        border: '1px solid var(--color-border)',
        borderRadius: 3,
      }}
    >
      <Tabs
        value={ activeTab }
        onChange={ handleTabChange }
        variant="fullWidth"
        aria-label="About Me 콘텐츠 섹션"
        sx={{
          borderBottom: '1px solid var(--color-border)',
          '& .MuiTab-root': { fontWeight: 700, fontSize: '1rem', color: 'var(--color-text-secondary)' },
          '& .MuiTab-root.Mui-selected': { color: 'var(--color-secondary)' },
          '& .MuiTabs-indicator': { height: 3, bgcolor: 'var(--color-primary)' },
        }}
      >
        {sections.map((section) => (
          <Tab
            key={ section.id }
            label={ section.title }
            id={ `${section.id}-tab` }
            aria-controls={ `${section.id}-panel` }
          />
        ))}
      </Tabs>

      {activeSection && (
        <Box
          role="tabpanel"
          id={ `${activeSection.id}-panel` }
          aria-labelledby={ `${activeSection.id}-tab` }
          sx={{ p: { xs: 3, md: 4 } }}
        >
          <Typography
            component="h2"
            sx={{
              mb: 2,
              color: 'var(--color-text-primary)',
              fontWeight: 700,
              fontSize: { xs: '1.375rem', md: '1.75rem' },
              lineHeight: 1.2,
            }}
          >
            {activeSection.title}
          </Typography>
          <AboutSectionContent content={ activeSection.content } isShownInHome={ activeSection.showInHome } />
        </Box>
      )}
    </Card>
  );
}

export default AboutSections;
