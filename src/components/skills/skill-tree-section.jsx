import { useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';

import SkillCard from './skill-card.jsx';
import SkillDetailDialog from './skill-detail-dialog.jsx';
import SectionHeader from '../ui/section-header.jsx';
import { SKILL_ORDER, SKILLS, TOTAL_PROJECTS } from '../../utils/skill-tree-data.js';

/**
 * SkillTreeSection 컴포넌트
 *
 * 홈 페이지의 Skill Tree 섹션입니다.
 * - 배운 순서(STEP 1 ~ 4)대로 놓은 스킬 카드 그리드 (모바일 2열 · 태블릿 이상 3열)
 * - 카드를 누르면 상세 팝업(SkillDetailDialog)이 열립니다.
 * 바깥 카드 모양은 홈의 다른 섹션(SectionCard)과 같게 맞췄습니다.
 *
 * Props:
 * @param {string} label - 상단 배지 텍스트 (예: 'SECTION 03') [Required]
 *
 * Example usage:
 * <SkillTreeSection label="SECTION 03" />
 */
function SkillTreeSection({ label }) {
  /** 닫히는 애니메이션 동안 내용이 사라지지 않도록 선택 기술과 열림 상태를 따로 관리 */
  const [selectedId, setSelectedId] = useState(SKILL_ORDER[0]);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const openDetail = (skillId) => {
    setSelectedId(skillId);
    setIsDetailOpen(true);
  };

  return (
    <Card
      component="section"
      id="skills"
      aria-labelledby="skills-title"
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
        <SectionHeader
          label={ label }
          title="Skill Tree"
          titleId="skills-title"
          description={ (
            <>
              STEP 1부터 배운 순서예요. 카드를 누르면 할 수 있는 일과 사용한 프로젝트를 자세히 볼 수 있어요.
              <Box component="span" sx={{ display: 'block', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                숙련도는 % 대신 배우는 중 · 써 봤어요 · 프로젝트에 적용했어요 3단계로 표시했어요.
              </Box>
            </>
          ) }
        />

        <Grid component="ul" container spacing={{ xs: 1.5, md: 2 }} sx={{ listStyle: 'none', m: 0, p: 0 }}>
          {SKILL_ORDER.map((skillId) => (
            <Grid component="li" key={ skillId } size={{ xs: 6, sm: 4 }}>
              <SkillCard skill={ SKILLS[skillId] } totalProjects={ TOTAL_PROJECTS } onSelect={ openDetail } />
            </Grid>
          ))}
        </Grid>
      </CardContent>

      <SkillDetailDialog
        isOpen={ isDetailOpen }
        skill={ SKILLS[selectedId] }
        totalProjects={ TOTAL_PROJECTS }
        onClose={ () => setIsDetailOpen(false) }
        onSelect={ setSelectedId }
      />
    </Card>
  );
}

export default SkillTreeSection;
