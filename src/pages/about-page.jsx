import { useState } from 'react';
import Stack from '@mui/material/Stack';

import AboutSections from '../components/about/about-sections.jsx';
import BasicInfoCard from '../components/about/basic-info-card.jsx';
import { aboutMeData } from '../utils/about-me-data.js';

/**
 * AboutPage 컴포넌트
 *
 * 상단에 기본 정보 카드, 아래에 콘텐츠 섹션(PC: 탭 / 모바일: 아코디언)을 보여줍니다.
 * 데이터는 useState 로 관리합니다. (utils/about-me-data.js 의 값을 초기값으로 사용)
 *
 * Props: 없음
 *
 * Example usage:
 * <AboutPage />
 */
function AboutPage() {
  const [aboutMe] = useState(aboutMeData);

  return (
    <Stack spacing={{ xs: 2, md: 3 }}>
      <BasicInfoCard basicInfo={ aboutMe.basicInfo } />
      <AboutSections sections={ aboutMe.sections } />
    </Stack>
  );
}

export default AboutPage;
