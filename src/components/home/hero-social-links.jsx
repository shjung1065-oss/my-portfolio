import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import { keyframes } from '@mui/material/styles';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

import { SNS_LINKS } from '../../utils/contact-info.js';

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const SOCIAL_ICONS = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
};

/**
 * HeroSocialLinks 컴포넌트
 *
 * Hero 아래쪽에 SNS 아이콘 버튼을 보여줍니다. 링크는 새 탭에서 열립니다.
 * utils/contact-info.js 의 SNS_LINKS 중 url 이 있고 아이콘이 준비된 항목만 표시합니다.
 * 마우스를 올리면 버튼이 떠오르며 초록 테두리로 바뀝니다.
 *
 * Props:
 * @param {number} delay - 등장 애니메이션 지연(초) [Optional, 기본값: 0]
 *
 * Example usage:
 * <HeroSocialLinks delay={ 1.4 } />
 */
function HeroSocialLinks({ delay = 0 }) {
  const visibleLinks = SNS_LINKS.filter((link) => link.url && SOCIAL_ICONS[link.id]);

  if (visibleLinks.length === 0) return null;

  return (
    <Stack
      direction="row"
      spacing={ 1.5 }
      sx={{
        alignItems: 'center',
        opacity: 0,
        animation: `${fadeIn} 0.6s ease-out ${delay}s forwards`,
        '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1 },
      }}
    >
      <Box component="span" sx={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.06em' }}>
        FIND ME
      </Box>
      <Box component="span" aria-hidden="true" sx={{ width: 24, height: '1px', bgcolor: 'rgba(255, 255, 255, 0.3)' }} />
      {visibleLinks.map(({ id, label, url }) => {
        const Icon = SOCIAL_ICONS[id];
        return (
          <Tooltip key={ id } title={ `${label} (새 탭)` }>
            <IconButton
              component="a"
              href={ url }
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ `${label} 새 탭에서 열기` }
              sx={{
                width: 44,
                height: 44,
                color: '#FFFFFF',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                transition: 'transform 0.2s ease, color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  color: 'var(--color-accent-on-navy)',
                  borderColor: 'var(--color-accent-on-navy)',
                  bgcolor: 'rgba(163, 209, 106, 0.1)',
                },
                '&:focus-visible': { outline: '2px solid #FFFFFF', outlineOffset: 2 },
              }}
            >
              <Icon />
            </IconButton>
          </Tooltip>
        );
      })}
    </Stack>
  );
}

export default HeroSocialLinks;
