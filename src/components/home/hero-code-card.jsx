import Box from '@mui/material/Box';
import { keyframes } from '@mui/material/styles';

const CODE_FONT = '"JetBrains Mono", Consolas, "Malgun Gothic", monospace';

/**
 * 줄 떨어지기 애니메이션 설정 (초)
 * - DROP_LINE_COUNT: 떨어지는 줄 수 (1 ~ 5번 줄, 6번 줄 '};' 은 처음부터 고정)
 * - 순서: 5번 → 4번 → 3번 → 2번 → 1번 줄
 * - DROP_START: 카드 등장 애니메이션(0.8초)이 거의 끝난 뒤 시작
 */
const DROP_LINE_COUNT = 5;
const DROP_START = 0.6;
const DROP_DURATION = 0.6;
const DROP_STAGGER = 0.18;

const cardIn = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;

/** 위에서 떨어져 바닥에 닿은 뒤 살짝 튀었다가 자리 잡기 */
const lineDrop = keyframes`
  0% { opacity: 0; transform: translateY(-48px); }
  60% { opacity: 1; transform: translateY(4px); }
  80% { transform: translateY(-2px); }
  100% { opacity: 1; transform: translateY(0); }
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
 * 줄 번호(0부터)에 맞는 떨어지기 애니메이션 스타일
 * 5번 줄(index 4)이 가장 먼저, 1번 줄(index 0)이 가장 나중에 떨어집니다.
 * 6번 줄 이후는 애니메이션 없이 처음부터 보입니다.
 */
const lineDropSx = (lineIndex, cardDelay) => {
  if (lineIndex >= DROP_LINE_COUNT) return {};
  const order = DROP_LINE_COUNT - 1 - lineIndex;
  const startAt = cardDelay + DROP_START + order * DROP_STAGGER;
  return {
    animation: `${lineDrop} ${DROP_DURATION}s cubic-bezier(0.22, 0.61, 0.36, 1) ${startAt}s both`,
    willChange: 'transform, opacity',
  };
};

/**
 * HeroCodeCard 컴포넌트
 *
 * Hero 오른쪽에 놓이는 코드 에디터 모양 카드입니다. 자기소개를 JavaScript 객체로 보여줍니다.
 * 코드는 처음부터 보이며, 카드가 등장한 직후 5번 줄부터 1번 줄까지 차례로 위에서 떨어지며 자리 잡습니다.
 * (6번 줄 '};' 은 처음부터 제자리에 있어 떨어지는 줄을 받쳐 주는 바닥 역할을 합니다.)
 * 마우스를 올리면 카드가 살짝 떠오르며 초록 테두리가 생깁니다.
 * '동작 줄이기' 설정 시 애니메이션 없이 바로 보입니다.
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
        '@media (prefers-reduced-motion: reduce)': {
          animation: 'none',
          opacity: 1,
          transition: 'none',
          '& .hero-code-card__line': { animation: 'none' },
        },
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

      {/* 코드 본문 (떨어지는 줄이 상단 바 위로 겹쳐 보이지 않도록 영역 밖은 잘라냄) */}
      <Box
        component="pre"
        aria-label="자기소개 코드"
        sx={{
          m: 0,
          p: { xs: 2, md: 2.5 },
          overflow: 'hidden',
          fontFamily: CODE_FONT,
          fontSize: { xs: '0.75rem', md: '0.8rem' },
          lineHeight: 1.8,
          whiteSpace: 'pre-wrap',
          wordBreak: 'keep-all',
        }}
      >
        {CODE_LINES.map((tokens, lineIndex) => (
          /* 줄 번호 + 코드를 한 줄로 묶어 함께 떨어지게 함 */
          <Box
            key={ lineIndex }
            component="span"
            className="hero-code-card__line"
            sx={{ display: 'block', ...lineDropSx(lineIndex, delay) }}
          >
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
