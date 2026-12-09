import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';

/**
 * SkillLogoBadge 컴포넌트
 *
 * 기술 로고(아이콘) 배지입니다. 로고에 마우스를 올리거나 터치하면 툴팁으로 기술 이름 · 숙련도를 알려줍니다.
 * 회전 · 글로우 효과는 부모 카드(SkillNodeCard)가 hover · focus · touch 될 때
 * 클래스 선택자(.skill-logo__icon)로 적용합니다.
 *
 * Props:
 * @param {elementType} icon - 표시할 MUI 아이콘 컴포넌트 [Required]
 * @param {string} tooltip - 툴팁 문구 [Required]
 * @param {boolean} isSelected - 선택된 카드인지 여부 (배경색 강조) [Optional, 기본값: false]
 *
 * Example usage:
 * <SkillLogoBadge icon={ HtmlIcon } tooltip="HTML · 프로젝트에 적용했어요" isSelected />
 */
function SkillLogoBadge({ icon: Icon, tooltip, isSelected = false }) {
  return (
    <Tooltip title={ tooltip } arrow placement="top" enterTouchDelay={ 0 } leaveTouchDelay={ 1500 }>
      <Box
        component="span"
        className="skill-logo__icon"
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          width: { xs: 32, md: 36 },
          height: { xs: 32, md: 36 },
          borderRadius: 2,
          bgcolor: isSelected ? 'var(--color-primary)' : 'var(--color-primary-light)',
          color: 'var(--color-text-primary)',
          boxShadow: '0 0 0 0 rgba(112, 181, 31, 0)',
          willChange: 'transform',
          transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease, background-color 0.2s ease',
        }}
      >
        {Icon && <Icon />}
      </Box>
    </Tooltip>
  );
}

export default SkillLogoBadge;
