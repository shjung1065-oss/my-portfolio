import { Fragment, useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

import BranchConnector from './branch-connector.jsx';
import SkillDetailPanel from './skill-detail-panel.jsx';
import SkillNodeCard from './skill-node-card.jsx';
import { SKILLS, TOTAL_PROJECTS, TREE_ROWS } from '../../utils/skill-tree-data.js';

const DETAIL_PANEL_ID = 'skill-detail-panel';

/**
 * SkillTreeSection 컴포넌트
 *
 * 홈 페이지의 Skill Tree 섹션입니다.
 * - 왼쪽(모바일: 위): 학습 순서대로 이어진 기술 트리 (HTML · CSS → JavaScript → React · Node.js → Supabase)
 * - 오른쪽(모바일: 아래): 선택한 기술의 상세 패널
 * 바깥 카드 모양은 홈의 다른 섹션(SectionCard)과 같게 맞췄습니다.
 *
 * Props:
 * @param {string} label - 상단 배지 텍스트 (예: 'SECTION 03') [Required]
 *
 * Example usage:
 * <SkillTreeSection label="SECTION 03" />
 */
function SkillTreeSection({ label }) {
  const [selectedId, setSelectedId] = useState(TREE_ROWS[0][0]);

  return (
    <Card
      component="section"
      id="skills"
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
        <Box
          component="span"
          sx={{
            display: 'inline-block',
            mb: 1.5,
            px: 1.25,
            py: 0.25,
            borderRadius: 10,
            bgcolor: 'var(--color-primary-light)',
            color: 'var(--color-text-primary)',
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
          }}
        >
          {label}
        </Box>
        <Typography
          component="h2"
          sx={{
            mb: 1,
            color: 'var(--color-text-primary)',
            fontWeight: 700,
            fontSize: { xs: '1.375rem', md: '1.75rem' },
            lineHeight: 1.2,
          }}
        >
          Skill Tree
        </Typography>
        <Typography sx={{ mb: 3, color: 'var(--color-text-secondary)', fontSize: { xs: '0.95rem', md: '1rem' }, lineHeight: 1.6 }}>
          위에서 아래로 배운 순서예요. 기술을 누르면 할 수 있는 일을 볼 수 있어요.
          <Box component="span" sx={{ display: 'block', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            숙련도는 % 대신 배우는 중 · 써 봤어요 · 프로젝트에 적용했어요 3단계로 표시했어요.
          </Box>
        </Typography>

        <Grid container spacing={{ xs: 3, md: 4 }} sx={{ alignItems: 'stretch' }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Box role="group" aria-label="기술 트리">
              {TREE_ROWS.map((row, rowIndex) => (
                <Fragment key={ row.join('-') }>
                  {rowIndex > 0 && <BranchConnector isMerge={ TREE_ROWS[rowIndex - 1].length > row.length } />}
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: row.length > 1 ? '1fr 1fr' : '1fr',
                      width: row.length > 1 ? '100%' : '50%',
                      mx: 'auto',
                      gap: { xs: 1.5, md: 2 },
                    }}
                  >
                    {row.map((skillId) => (
                      <SkillNodeCard
                        key={ skillId }
                        skill={ SKILLS[skillId] }
                        totalProjects={ TOTAL_PROJECTS }
                        isSelected={ selectedId === skillId }
                        onSelect={ setSelectedId }
                        detailPanelId={ DETAIL_PANEL_ID }
                      />
                    ))}
                  </Box>
                </Fragment>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <SkillDetailPanel id={ DETAIL_PANEL_ID } skill={ SKILLS[selectedId] } totalProjects={ TOTAL_PROJECTS } />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}

export default SkillTreeSection;
