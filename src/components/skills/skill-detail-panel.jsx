import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import FolderOutlinedIcon from '@mui/icons-material/FolderOutlined';

import SkillLevelBar from './skill-level-bar.jsx';

/**
 * SkillDetailPanel 컴포넌트
 *
 * 선택한 기술의 상세 정보(분류 · 숙련도 · 할 수 있는 일 · 사용 프로젝트 수)를 보여줍니다.
 * 선택이 바뀌면 스크린리더가 새 내용을 읽도록 aria-live 를 사용합니다.
 *
 * Props:
 * @param {string} id - 패널 요소 id (노드 카드의 aria-controls 대상) [Required]
 * @param {object} skill - { name, category, level, projectCount, canDo } [Required]
 * @param {number} totalProjects - 전체 프로젝트 수 [Required]
 *
 * Example usage:
 * <SkillDetailPanel id="skill-detail" skill={ SKILLS.react } totalProjects={ 2 } />
 */
function SkillDetailPanel({ id, skill, totalProjects }) {
  return (
    <Box
      id={ id }
      aria-live="polite"
      sx={{
        height: '100%',
        p: { xs: 2.5, md: 3 },
        borderRadius: 3,
        bgcolor: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border)',
      }}
    >
      <Stack direction="row" spacing={ 1 } sx={{ alignItems: 'center', mb: 2 }}>
        <Typography
          component="h3"
          sx={{ color: 'var(--color-text-primary)', fontWeight: 800, fontSize: { xs: '1.3rem', md: '1.5rem' }, lineHeight: 1.2 }}
        >
          {skill.name}
        </Typography>
        <Chip label={ skill.category } size="small" sx={{ bgcolor: 'var(--color-primary-light)', color: 'var(--color-text-primary)', fontWeight: 700 }} />
      </Stack>

      <Box sx={{ mb: 2.5 }}>
        <SkillLevelBar key={ skill.id } level={ skill.level } />
      </Box>

      <Box component="span" sx={{ display: 'block', mb: 1, color: 'var(--color-text-primary)', fontWeight: 700, fontSize: '0.95rem' }}>
        할 수 있는 일
      </Box>
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, mb: 2.5 }}>
        {skill.canDo.map((item) => (
          <Box
            component="li"
            key={ item }
            sx={{ display: 'flex', gap: 1, alignItems: 'flex-start', mb: 1, color: 'var(--color-text-secondary)', fontSize: { xs: '0.9rem', md: '0.95rem' }, lineHeight: 1.5 }}
          >
            <CheckCircleOutlinedIcon sx={{ fontSize: 18, mt: '2px', color: 'var(--color-secondary)' }} />
            {item}
          </Box>
        ))}
      </Box>

      <Stack direction="row" spacing={ 1 } sx={{ alignItems: 'center', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
        <FolderOutlinedIcon sx={{ fontSize: 20, color: 'var(--color-accent)' }} />
        <Box component="span">
          전체 프로젝트 {totalProjects}개 중 <Box component="strong" sx={{ color: 'var(--color-text-primary)' }}>{skill.projectCount}개</Box>에 사용
        </Box>
      </Stack>
    </Box>
  );
}

export default SkillDetailPanel;
