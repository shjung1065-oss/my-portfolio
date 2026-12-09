import Box from '@mui/material/Box';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ZoomInIcon from '@mui/icons-material/ZoomIn';

/** 오버레이에 미리 보여줄 기술 스택 최대 개수 */
const PREVIEW_TECH_COUNT = 3;

/**
 * ProjectCardOverlay 컴포넌트
 *
 * 프로젝트 카드 썸네일 위에 겹쳐지는 정보 오버레이입니다.
 * 평소에는 투명하게 숨어 있다가, 카드에 마우스를 올리거나(포커스 · 터치 포함) 하면
 * 남색 그라데이션과 함께 주요 기술 · 기여도 · '자세히 보기' 안내가 아래에서 떠오릅니다.
 * 표시 여부는 부모 카드(ProjectCard)가 클래스 선택자(.project-card__overlay)로 제어합니다.
 * 같은 정보가 카드 본문에 있으므로 스크린리더에서는 숨기고, 클릭은 카드 링크로 통과시킵니다.
 *
 * Props:
 * @param {string[]} techStack - 기술 스택 목록 [Optional, 기본값: []]
 * @param {number} contribution - 기여도(%) [Optional]
 *
 * Example usage:
 * <ProjectCardOverlay techStack={ project.tech_stack } contribution={ project.contribution } />
 */
function ProjectCardOverlay({ techStack = [], contribution }) {
  const previewTech = (techStack ?? []).slice(0, PREVIEW_TECH_COUNT);
  const restCount = (techStack?.length ?? 0) - previewTech.length;

  return (
    <Box
      className="project-card__overlay"
      aria-hidden="true"
      sx={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        p: { xs: 1.5, sm: 2 },
        color: '#FFFFFF',
        background: 'linear-gradient(180deg, rgba(31, 42, 68, 0.15) 0%, rgba(31, 42, 68, 0.88) 100%)',
        opacity: 0,
        pointerEvents: 'none',
        transition: 'opacity 0.35s ease',
        willChange: 'opacity',
      }}
    >
      <Box
        sx={{
          alignSelf: 'flex-end',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 40,
          height: 40,
          borderRadius: '50%',
          bgcolor: 'rgba(255, 255, 255, 0.18)',
          backdropFilter: 'blur(4px)',
        }}
      >
        <ZoomInIcon />
      </Box>

      <Box
        className="project-card__overlay-content"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          transform: 'translateY(16px)',
          transition: 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
        }}
      >
        {previewTech.length > 0 && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {previewTech.map((tech) => (
              <Box
                component="span"
                key={ tech }
                sx={{
                  px: 1,
                  py: 0.25,
                  borderRadius: 10,
                  bgcolor: 'rgba(255, 255, 255, 0.16)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                }}
              >
                {tech}
              </Box>
            ))}
            {restCount > 0 && (
              <Box component="span" sx={{ px: 0.5, py: 0.25, fontSize: '0.72rem', fontWeight: 700, opacity: 0.8 }}>
                +{restCount}
              </Box>
            )}
          </Box>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
          <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontWeight: 800, fontSize: '0.95rem' }}>
            자세히 보기
            <ArrowForwardIcon sx={{ fontSize: 18 }} />
          </Box>
          {contribution != null && (
            <Box component="span" sx={{ color: 'var(--color-accent-on-navy)', fontSize: '0.8rem', fontWeight: 700 }}>
              기여도 {contribution}%
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default ProjectCardOverlay;
