import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Stack from '@mui/material/Stack';

import HomeAboutSection from '../components/about/home-about-section.jsx';
import HeroSection from '../components/home/hero-section.jsx';
import ContactSection from '../components/contact/contact-section.jsx';
import HomeProjectsSection from '../components/projects/home-projects-section.jsx';
import SkillTreeSection from '../components/skills/skill-tree-section.jsx';
import SectionCard from '../components/ui/section-card.jsx';

const HOME_SECTIONS = [
  {
    id: 'hero',
    title: 'Hero',
    isHero: true,
  },
  {
    id: 'about',
    title: 'About Me',
  },
  {
    id: 'skills',
    title: 'Skill Tree',
  },
  {
    id: 'projects',
    title: 'Projects',
  },
];

const toSectionLabel = (index) => `SECTION ${String(index + 1).padStart(2, '0')}`;

/**
 * HomePage 컴포넌트
 *
 * Hero · About Me · Skill Tree · Projects · Contact 5개 섹션으로 구성된 홈 페이지입니다.
 *
 * Props: 없음
 *
 * Example usage:
 * <HomePage />
 */
function HomePage() {
  const { hash } = useLocation();

  /** 푸터의 '방명록 남기기'(/#contact)처럼 해시로 들어오면 해당 섹션으로 스크롤 */
  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  return (
    <Stack spacing={{ xs: 2, md: 3 }}>
      {HOME_SECTIONS.map((section, index) => {
        if (section.isHero) {
          return <HeroSection key={ section.id } id={ section.id } />;
        }
        if (section.id === 'skills') {
          return <SkillTreeSection key={ section.id } label={ toSectionLabel(index) } />;
        }
        if (section.id === 'projects') {
          return <HomeProjectsSection key={ section.id } label={ toSectionLabel(index) } />;
        }
        if (section.id === 'about') {
          return <HomeAboutSection key={ section.id } label={ toSectionLabel(index) } />;
        }
        return (
          <SectionCard
            key={ section.id }
            id={ section.id }
            label={ toSectionLabel(index) }
            title={ section.title }
            description={ section.description }
          />
        );
      })}
      <ContactSection label={ toSectionLabel(HOME_SECTIONS.length) } />
    </Stack>
  );
}

export default HomePage;
