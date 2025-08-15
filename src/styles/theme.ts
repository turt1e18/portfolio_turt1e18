import { css } from "styled-components";

// --------------------------------------------------------
// 공통 변수 (색상을 제외한 나머지 테마 요소)
// --------------------------------------------------------
const common = {
  // 반응형 브레이크포인트
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px"
  },
  // 폰트 패밀리
  fonts: {
    body: "Inter, sans-serif",
    code: "Courier New, monospace"
  },
  // 폰트 크기 (rem)
  fontSizes: {
    xs: "0.75rem",
    sm: "0.875rem",
    base: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem",
    "5xl": "3rem",
    "6xl": "3.75rem"
  }
};

// --------------------------------------------------------
// 라이트 모드 테마 정의
// --------------------------------------------------------
export const lightTheme = {
  colors: {
    // 공통 색상
    purple: "#7852FF",
    indigo: "#6366F1",
    white: "#FFFFFF",

    // 라이트 모드 고유 색상
    background: "#F9FAFB",
    backgroundHero: "#F9FAFB", 
    card: "#FFFFFF",
    border: "#E5E7EB",
    text: {
      primary: "#1F2937",
      secondary: "#4B5563",
      muted: "#6B7280",
      ghost: "rgba(31, 41, 55, 0.05)"
    },
    button: {
      primary: {
        default: "#4F46E5",
        hover: "#4338CA"
      },
      secondary: {
        default: "#1F2937",
        hover: "#111827"
      }
    },
    logo: {
      ghost: "rgba(99, 102, 241, 0.08)"
    },
    gradient: {
      purple: "rgba(120, 82, 255, 0.05)",
      indigo: "rgba(99, 102, 241, 0.05)"
    }
  },
  ...common
};

// --------------------------------------------------------
// 다크 모드 테마 정의
// --------------------------------------------------------
export const darkTheme = {
  colors: {
    // 공통 색상
    purple: "#7852FF",
    indigo: "#6366F1",
    white: "#FFFFFF",

    // 다크 모드 고유 색상
    background: "#111827",
    backgroundHero: "#1a1c24",
    card: "rgba(31, 41, 55, 0.5)",
    border: "#374151",
    text: {
      primary: "#FFFFFF",
      secondary: "#9CA3AF",
      muted: "#9CA3AF",
      ghost: "rgba(255, 255, 255, 0.05)"
    },
    button: {
      primary: {
        default: "#4F46E5",
        hover: "#4338CA"
      },
      secondary: {
        default: "#E5E7EB",
        hover: "#D1D5DB"
      }
    },
    logo: {
      ghost: "rgba(99, 102, 241, 0.08)"
    },
    gradient: {
      purple: "rgba(120, 82, 255, 0.1)",
      indigo: "rgba(99, 102, 241, 0.1)"
    }
  },
  ...common
};

// --------------------------------------------------------
// 믹스인(Mixin)과 타입 정의
// --------------------------------------------------------
type BreakpointKeys = keyof typeof common.breakpoints;

export const media = (
  Object.keys(common.breakpoints) as BreakpointKeys[]
).reduce(
  (acc, label) => {
    acc[label] = (...args: Parameters<typeof css>) => css`
      @media (min-width: ${common.breakpoints[label]}) {
        ${css(...args)};
      }
    `;
    return acc;
  },
  {} as Record<
    BreakpointKeys,
    (...args: Parameters<typeof css>) => ReturnType<typeof css>
  >
);

export type ThemeType = typeof lightTheme;
