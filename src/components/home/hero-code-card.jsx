import Box from '@mui/material/Box';
import { keyframes } from '@mui/material/styles';
import MouseOutlinedIcon from '@mui/icons-material/MouseOutlined';

const CODE_FONT = '"JetBrains Mono", Consolas, "Malgun Gothic", monospace';

/**
 * 한 줄이 진해지는 시간(초)과 다음 줄이 시작되기까지의 간격(초)
 * 간격 = 진해지는 시간 → 앞 줄이 다 진해진 뒤 다음 줄이 시작 (1번 → 6번 순서)
 */
const REVEAL_DURATION = 0.4;
const LINE_STAGGER = 0.4;
/** 마우스를 뗄 때 숨겨지는 시간(초) */
const HIDE_DURATION = 0.3;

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
 * 줄 번호와 코드 글자는 처음에 숨겨져 있고, 마우스를 올리면 1번 줄부터 한 줄씩 순서대로 진하게 나타납니다.
 * (마우스가 없는 터치 화면에서는 처음부터 보입니다.)
 * 마우스를 올리면 카드가 살짝 떠오르며 초록 테두리가 생깁니다.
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
        /* 줄 번호 + 코드: 숨김 → 마우스를 올리면 1번 줄부터 한 줄씩 진하게 (떼면 한 번에 숨김) */
        '& .hero-code-card__line': { opacity: 0, transition: `opacity ${HIDE_DURATION}s ease` },
        '& .hero-code-card__hint': { opacity: 1, transition: 'opacity 0.3s ease' },
        '@media (hover: hover)': {
          '&:hover .hero-code-card__line': {
            opacity: 1,
            transition: `opacity ${REVEAL_DURATION}s ease-in calc(var(--line-index) * ${LINE_STAGGER}s)`,
          },
          '&:hover .hero-code-card__hint': { opacity: 0 },
        },
        '@media (hover: none)': {
          '& .hero-code-card__line': { opacity: 1 },
          '& .hero-code-card__hint': { display: 'none' },
        },
        '@media (prefers-reduced-motion: reduce)': {
          animation: 'none',
          opacity: 1,
          transition: 'none',
          '& .hero-code-card__line, &:hover .hero-code-card__line': { transition: 'none' },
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

      {/* 코드 본문 */}
      <Box
        component="pre"
        aria-label="자기소개 코드"
        sx={{
          position: 'relative',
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
          /* 줄 번호 + 코드를 한 줄로 묶어, 1번 줄부터 순서대로 나타나게 함 (--line-index 로 지연 시간 계산) */
          <Box
            key={ lineIndex }
            component="span"
            className="hero-code-card__line"
            style={{ '--line-index': lineIndex }}
            sx={{ display: 'block' }}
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

        {/* 숨겨져 있을 때 보이는 안내 문구 */}
        <Box
          component="span"
          className="hero-code-card__hint"
          aria-hidden="true"
          sx={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 0.75,
            color: 'rgba(255, 255, 255, 0.55)',
            fontFamily: CODE_FONT,
            fontSize: '0.8rem',
            pointerEvents: 'none',
          }}
        >
          <MouseOutlinedIcon sx={{ fontSize: 18 }} />
          마우스를 올려 보세요
        </Box>
      </Box>
    </Box>
  );
}

export default HeroCodeCard;
