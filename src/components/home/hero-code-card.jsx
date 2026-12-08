import Box from '@mui/material/Box';
import { keyframes } from '@mui/material/styles';

const CODE_FONT = '"JetBrains Mono", Consolas, "Malgun Gothic", monospace';

const cardIn = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;

/** 코드 한 줄을 이루는 조각: [텍스트, 색상] */
const SYNTAX = {
  keyword: '#C792EA',
  name: '#FFFFFF',
  key: '#82AAFF',
  string: '#A3D16A',
  punct: 'rgba(255, 255, 255, 0.6)',
};

const CODE_LINES = [
  [['const ', 'keyword'], ['sehee', 'name'], [' = {', 'punct']],
  [['  role', 'key'], [': ', 'punct'], ["'Frontend Developer'", 'string'], [',', 'punct']],
  [['  strength', 'key'], [': ', 'punct'], ["'소통'", 'string'], [',', 'punct']],
  [['  stack', 'key'], [': [', 'punct'], ["'HTML'", 'string'], [', ', 'punct'], ["'CSS'", 'string'], [', ', 'punct'], ["'JS'", 'string'], [', ', 'punct'], ["'React'", 'string'], ['],', 'punct']],
  [['  motto', 'key'], [': ', 'punct'], ["'먼저 듣고, 화면으로 답하기'", 'string'], [',', 'punct']],
  [['};', 'punct']],
];

/**
 * HeroCodeCard 컴포넌트
 *
 * Hero 오른쪽에 놓이는 코드 에디터 모양 카드입니다. 자기소개를 JavaScript 객체로 보여줍니다.
 * 마우스를 올리면 살짝 떠오르며 초록 테두리가 생깁니다.
 *
 * Props:
 * @param {number} delay - 등장 애니메이션 지연(초) [Optional, 기본값: 0]
 *
 * Example usage:
 * <HeroCodeCard delay={ 0.6 } />
 */
function HeroCodeCard({ delay = 0 }) {
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 400,
        mx: 'auto',
        borderRadius: 3,
        overflow: 'hidden',
        bgcolor: 'rgba(13, 19, 33, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.35)',
        backdropFilter: 'blur(6px)',
        opacity: 0,
        animation: `${cardIn} 0.8s ease-out ${delay}s forwards`,
        transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
        '&:hover': {
          transform: 'translateY(-6px)',
          borderColor: 'var(--color-primary)',
          boxShadow: '0 28px 48px rgba(0, 0, 0, 0.45)',
        },
        '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1, transition: 'none' },
      }}
    >
      {/* 에디터 상단 바 */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, py: 1.25, borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
        {['#FF5F57', '#FEBC2E', '#28C840'].map((color) => (
          <Box key={ color } sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: color }} />
        ))}
        <Box component="span" sx={{ ml: 1, fontFamily: CODE_FONT, fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.55)' }}>
          about-me.js
        </Box>
      </Box>

      {/* 코드 본문 */}
      <Box
        component="pre"
        aria-label="자기소개 코드"
        sx={{
          m: 0,
          p: { xs: 2, md: 2.5 },
          fontFamily: CODE_FONT,
          fontSize: { xs: '0.75rem', md: '0.8rem' },
          lineHeight: 1.8,
          whiteSpace: 'pre-wrap',
          wordBreak: 'keep-all',
        }}
      >
        {CODE_LINES.map((tokens, lineIndex) => (
          <Box key={ lineIndex } component="span" sx={{ display: 'block' }}>
            <Box component="span" sx={{ display: 'inline-block', width: '1.75em', color: 'rgba(255, 255, 255, 0.25)', userSelect: 'none' }}>
              {lineIndex + 1}
            </Box>
            {tokens.map(([text, type], tokenIndex) => (
              <Box key={ tokenIndex } component="span" sx={{ color: SYNTAX[type] }}>
                {text}
              </Box>
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default HeroCodeCard;
