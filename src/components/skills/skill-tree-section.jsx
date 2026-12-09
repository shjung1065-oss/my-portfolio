import { useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

import SkillDetailDialog from './skill-detail-dialog.jsx';
import SkillFlipCard from './skill-flip-card.jsx';
import SectionHeader from '../ui/section-header.jsx';
import useInView from '../../hooks/use-in-view.js';
import { SKILL_ORDER, SKILLS, TOTAL_PROJECTS } from '../../utils/skill-tree-data.js';

/**
 * SkillTreeSection 컴포넌트
 *
 * 홈 페이지의 Skill Tree 섹션입니다. 배운 순서(STEP 1 ~ 4)대로 세로로 긴 뒤집기 카드를 나란히 놓습니다.
 * - 태블릿: 2열 · 데스크톱: 3열 그리드
 * - 모바일: 옆으로 넘기는 슬라이드 (scroll-snap, 다음 카드가 살짝 보여 넘길 수 있음을 알려줌)
 * - 카드를 누르면 뒤집혀 설명이 보이고, 뒷면의 '자세히 보기'로 상세 팝업(SkillDetailDialog)이 열립니다.
 * - 섹션이 화면에 들어오면 카드가 차례대로 떠오르며 나타납니다.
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
  const { ref: listRef, isInView } = useInView();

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
              STEP 1부터 배운 순서예요. 카드를 누르면 뒤집혀서 할 수 있는 일이 보이고, &apos;자세히 보기&apos;로 사용한 프로젝트까지 볼 수 있어요.
              <Box component="span" sx={{ display: 'block', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                숙련도는 % 대신 배우는 중 · 써 봤어요 · 프로젝트에 적용했어요 3단계로 표시했어요.
              </Box>
            </>
          ) }
        />

        <Box
          component="ul"
          ref={ listRef }
          aria-label="기술 카드 목록"
          sx={{
            listStyle: 'none',
            m: 0,
            p: 0,
            display: { xs: 'flex', sm: 'grid' },
            gridTemplateColumns: { sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: { xs: 1.5, md: 2 },
            /* 모바일 슬라이드: 가로 스크롤 + 카드 단위로 멈춤 */
            overflowX: { xs: 'auto', sm: 'visible' },
            scrollSnapType: { xs: 'x mandatory', sm: 'none' },
            scrollPaddingInline: '8px',
            mx: { xs: -1, sm: 0 },
            px: { xs: 1, sm: 0 },
            py: { xs: 1, sm: 0 },
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {SKILL_ORDER.map((skillId, index) => (
            <Box
              component="li"
              key={ skillId }
              sx={{ flex: { xs: '0 0 80%', sm: 'initial' }, scrollSnapAlign: 'center' }}
            >
              <SkillFlipCard
                skill={ SKILLS[skillId] }
                totalProjects={ TOTAL_PROJECTS }
                index={ index }
                isVisible={ isInView }
                onOpenDetail={ openDetail }
              />
            </Box>
          ))}
        </Box>
        <Box
          aria-hidden="true"
          sx={{ display: { xs: 'block', sm: 'none' }, mt: 1, textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.8rem' }}
        >
          ← 옆으로 넘겨 보세요 →
        </Box>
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
