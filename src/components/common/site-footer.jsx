import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import EmailContactButton from './email-contact-button.jsx';
import GuestbookLinkButton from './guestbook-link-button.jsx';
import SnsLinks from './sns-links.jsx';
import { CONTACT_EMAIL } from '../../utils/contact-info.js';

/**
 * SiteFooter 컴포넌트
 *
 * 모든 페이지 하단에 고정으로 붙는 푸터입니다. 이메일 · 방명록 문의 버튼과 SNS 아이콘을 한 줄로 배치합니다.
 * (이메일 버튼은 contact-info.js 의 CONTACT_EMAIL 이 있을 때만 보입니다.)
 *
 * Props: 없음
 *
 * Example usage:
 * <SiteFooter />
 */
function SiteFooter() {
  return (
    <Box
      component="footer"
      sx={{
        width: '100%',
        bgcolor: 'var(--color-ivory)',
        borderTop: '1px solid var(--color-ivory-line)',
      }}
    >
      <Container
        maxWidth="md"
        sx={{
          py: { xs: 3, md: 4 },
          px: { xs: 2, md: 3 },
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Box>
          <Box sx={{ color: 'var(--color-text-primary)', fontWeight: 700, fontSize: '0.95rem' }}>
            문의
          </Box>
          <Box sx={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            {CONTACT_EMAIL ? '이메일이나 방명록으로 편하게 연락 주세요.' : '방명록에 남겨 주시면 확인 후 연락드려요.'}
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.5 }}>
          <EmailContactButton size="small" isCompact />
          <GuestbookLinkButton size="small" />
          <Box sx={{ width: '1px', height: 20, bgcolor: 'var(--color-ivory-line)' }} />
          <SnsLinks color="var(--color-text-secondary)" />
        </Box>
      </Container>
    </Box>
  );
}

export default SiteFooter;
