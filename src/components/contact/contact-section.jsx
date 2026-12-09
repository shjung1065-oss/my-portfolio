import Box from '@mui/material/Box';

import EmailContactButton from '../common/email-contact-button.jsx';
import GuestbookLinkButton from '../common/guestbook-link-button.jsx';
import SnsLinks from '../common/sns-links.jsx';
import GuestbookBoard from '../guestbook/guestbook-board.jsx';
import SectionHeader from '../ui/section-header.jsx';
import { CONTACT_EMAIL } from '../../utils/contact-info.js';

/**
 * ContactSection 컴포넌트
 *
 * Home 탭의 Contact 섹션입니다. 인사말 → 문의(이메일 · 방명록 바로가기 · SNS) → 방명록 순서로 세로 배치합니다.
 * 이메일 버튼은 contact-info.js 의 CONTACT_EMAIL 이 있을 때만 보입니다.
 *
 * Props:
 * @param {string} label - 상단 섹션 번호 텍스트 (예: 'SECTION 05') [Required]
 *
 * Example usage:
 * <ContactSection label="SECTION 05" />
 */
function ContactSection({ label }) {
  return (
    <Box
      component="section"
      id="contact"
      aria-labelledby="contact-title"
      sx={{
        scrollMarginTop: 80,
        bgcolor: 'var(--color-ivory)',
        border: '1px solid var(--color-ivory-line)',
        borderRadius: 3,
        px: { xs: 2.5, md: 6 },
        py: { xs: 4, md: 6 },
      }}
    >
      <SectionHeader
        label={ label }
        title="Contact"
        titleId="contact-title"
        description={ (
          <>
            궁금한 점이나 함께하고 싶은 일이 있다면 편하게 연락 주세요.
            <br />
            짧은 인사도 방명록에 남겨 주시면 반갑게 읽을게요.
          </>
        ) }
      />

      <Box
        sx={{
          mt: { xs: 4, md: 5 },
          mb: { xs: 4, md: 5 },
          pb: { xs: 4, md: 5 },
          borderBottom: '1px solid var(--color-ivory-line)',
        }}
      >
        <Box sx={{ mb: 2, color: 'var(--color-text-primary)', fontWeight: 700, fontSize: { xs: '1rem', md: '1.1rem' } }}>
          문의
        </Box>
        <Box sx={{ mb: 2, color: 'var(--color-text-secondary)', fontSize: { xs: '0.95rem', md: '1rem' }, lineHeight: 1.6 }}>
          {CONTACT_EMAIL
            ? '채용 · 협업 제안은 이메일로 보내 주시면 빠르게 답장드릴게요. 가벼운 문의는 방명록도 좋아요.'
            : '문의는 방명록으로 남겨 주세요. 연락처를 함께 적어 주시면 확인 후 직접 연락드릴게요.'}
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.5 }}>
          <EmailContactButton size="large" />
          <GuestbookLinkButton size="large" />
          <SnsLinks color="var(--color-text-secondary)" />
        </Box>
      </Box>

      <GuestbookBoard />
    </Box>
  );
}

export default ContactSection;
