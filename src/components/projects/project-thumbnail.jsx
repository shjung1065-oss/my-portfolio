import { useState } from 'react';
import Box from '@mui/material/Box';

/**
 * ProjectThumbnail 컴포넌트
 *
 * image.thum.io 가 실시간으로 만든 사이트 스크린샷을 16:9 비율로 보여줍니다.
 * 이미지를 받는 동안에는 친근한 로딩 일러스트를, 실패하면 대체 화면을 보여줍니다.
 * coverEmoji 가 있으면 캡처 이미지 대신 이모지 + 제목 커버를 보여줍니다. (로그인 화면만 찍히는 사이트 등)
 *
 * Props:
 * @param {string} src - 썸네일 이미지 URL [Required]
 * @param {string} alt - 대체 텍스트 [Required]
 * @param {string} title - 커버에 표시할 프로젝트 제목 [Optional]
 * @param {string} coverEmoji - 이모지 커버 사용 시 표시할 이모지 [Optional]
 * @param {boolean} isPriority - 첫 화면 이미지 여부 (true 면 즉시 로드, false 면 지연 로드) [Optional, 기본값: false]
 *
 * Example usage:
 * <ProjectThumbnail src={ project.thumbnail_url } alt="홈베이킹 화면" isPriority />
 * <ProjectThumbnail src={ project.thumbnail_url } alt="제주도 여행" title="제주도 여행" coverEmoji="🍊" />
 */
function ProjectThumbnail({ src, alt, title, coverEmoji, isPriority = false }) {
  const [status, setStatus] = useState('loading');

  if (coverEmoji) {
    return (
      <Box
        className="project-thumbnail"
        role="img"
        aria-label={ alt }
        sx={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16 / 9',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
          color: '#FFFFFF',
          background: 'linear-gradient(135deg, #1E7CF2 0%, #2BB3A3 100%)',
        }}
      >
        <Box
          className="project-thumbnail__image"
          aria-hidden="true"
          sx={{
            fontSize: { xs: '3rem', md: '4rem' },
            lineHeight: 1,
            filter: 'drop-shadow(0 6px 12px rgba(0, 0, 0, 0.2))',
            transition: 'transform 0.4s ease',
          }}
        >
          {coverEmoji}
        </Box>
        {title && (
          <Box
            aria-hidden="true"
            sx={{ fontWeight: 800, fontSize: { xs: '1.25rem', md: '1.5rem' }, textShadow: '0 2px 10px rgba(0, 0, 0, 0.25)' }}
          >
            {title}
          </Box>
        )}
      </Box>
    );
  }

  return (
    <Box
      className="project-thumbnail"
      sx={{
        position: 'relative',
        width: '100%',
        aspectRatio: '16 / 9',
        overflow: 'hidden',
        bgcolor: 'var(--color-bg-secondary)',
      }}
    >
      {status !== 'loaded' && (
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 0.5,
            color: 'var(--color-text-muted)',
            fontSize: '0.85rem',
            background: status === 'loading'
              ? 'linear-gradient(110deg, var(--color-bg-secondary) 30%, var(--color-border) 50%, var(--color-bg-secondary) 70%)'
              : 'var(--color-bg-secondary)',
            backgroundSize: '200% 100%',
            animation: status === 'loading' ? 'project-shimmer 1.4s linear infinite' : 'none',
            '@keyframes project-shimmer': {
              from: { backgroundPosition: '100% 0' },
              to: { backgroundPosition: '-100% 0' },
            },
          }}
        >
          <Box component="span" sx={{ fontSize: '2rem', lineHeight: 1 }}>
            {status === 'loading' ? '🧁' : '🖼️'}
          </Box>
          {status === 'loading' ? '미리보기를 준비하고 있어요…' : '미리보기를 불러오지 못했어요'}
        </Box>
      )}

      {status !== 'error' && (
        <Box
          component="img"
          className="project-thumbnail__image"
          src={ src }
          alt={ alt }
          loading={ isPriority ? 'eager' : 'lazy' }
          fetchPriority={ isPriority ? 'high' : 'auto' }
          decoding="async"
          onLoad={ () => setStatus('loaded') }
          onError={ () => setStatus('error') }
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top center',
            opacity: status === 'loaded' ? 1 : 0,
            transition: 'opacity 0.4s ease, transform 0.4s ease',
          }}
        />
      )}
    </Box>
  );
}

export default ProjectThumbnail;
