import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import CheckIcon from '@mui/icons-material/Check';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';

import InteractiveButton from '../ui/interactive-button.jsx';
import { CONTACT_EMAIL } from '../../utils/contact-info.js';

/** '복사했어요' 표시 유지 시간(ms) */
const COPIED_MS = 1800;

/**
 * EmailContactButton 컴포넌트
 *
 * 이메일 연락 버튼입니다. (버튼 규칙: 보조 행동 = outline)
 * - 버튼을 누르면 메일 앱이 열림 (mailto)
 * - 옆의 복사 아이콘을 누르면 주소가 클립보드에 복사됨 (메일 앱이 없는 PC 환경 대비)
 * 복사 결과는 툴팁과 스크린리더 안내(aria-live)로 알려줍니다.
 * contact-info.js 의 CONTACT_EMAIL 이 비어 있으면 아무것도 보여주지 않습니다.
 *
 * Props:
 * @param {string} size - 버튼 크기 'small' | 'medium' | 'large' [Optional, 기본값: 'medium']
 * @param {boolean} isCompact - 주소 대신 '이메일'만 표시 (좁은 공간용) [Optional, 기본값: false]
 *
 * Example usage:
 * <EmailContactButton size="large" />
 * <EmailContactButton size="small" isCompact />
 */
function EmailContactButton({ size = 'medium', isCompact = false }) {
  const [copyState, setCopyState] = useState('idle');
  const timerRef = useRef(0);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  if (!CONTACT_EMAIL) return null;

  const handleCopy = async () => {
    window.clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
    timerRef.current = window.setTimeout(() => setCopyState('idle'), COPIED_MS);
  };

  const tooltipText = {
    idle: '이메일 주소 복사',
    copied: '복사했어요!',
    failed: '복사하지 못했어요. 주소를 직접 선택해 주세요.',
  }[copyState];

  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
      <InteractiveButton
        tone="outline"
        size={ size }
        href={ `mailto:${CONTACT_EMAIL}` }
        startIcon={ <MailOutlinedIcon /> }
        aria-label={ `${CONTACT_EMAIL} 로 이메일 보내기` }
        sx={{ textTransform: 'none', whiteSpace: 'nowrap' }}
      >
        {isCompact ? '이메일' : CONTACT_EMAIL}
      </InteractiveButton>

      <Tooltip title={ tooltipText } arrow open={ copyState !== 'idle' ? true : undefined }>
        <IconButton
          onClick={ handleCopy }
          aria-label="이메일 주소 복사"
          size={ size === 'large' ? 'medium' : 'small' }
          sx={{
            color: copyState === 'copied' ? 'var(--color-secondary)' : 'var(--color-text-secondary)',
            '&:hover': { color: 'var(--color-secondary)' },
          }}
        >
          {copyState === 'copied' ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
        </IconButton>
      </Tooltip>

      {/* 스크린리더 안내 */}
      <Box component="span" aria-live="polite" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
        {copyState === 'copied' ? '이메일 주소를 복사했어요.' : ''}
      </Box>
    </Box>
  );
}

export default EmailContactButton;
