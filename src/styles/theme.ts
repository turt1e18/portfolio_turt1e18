import { css } from "styled-components";

// --------------------------------------------------------
// 테마 색상 정의
// --------------------------------------------------------
const colors = {
  // 공통 색상
  purple: "#7852FF",
  indigo: "#6366F1",
  white: "#FFFFFF",

  // 라이트 모드 색상
  light: {
    background: "#F9FAFB", // body background
    card: "#FFFFFF", // 카드 배경색
    border: "#E5E7EB", // 카드 테두리색
    text: {
      primary: "#1F2937", // 기본 텍스트 (text-gray-900)
      secondary: "#4B5563", // 보조 텍스트 (text-gray-600)
      muted: "#6B7280" // 부가 정보 텍스트 (text-gray-500)
    },
    button: {
      primary: {
        default: "#4F46E5", // bg-indigo-600
        hover: "#4338CA" // hover:bg-indigo-700
      },
      secondary: {
        default: "#1F2937", // bg-gray-800
        hover: "#111827" // hover:bg-gray-900
      }
    }
  },

  // 다크 모드 색상
  dark: {
    background: "#111827", // body dark:bg-gray-900
    backgroundHero: "#1a1c24", // .dev-bg
    card: "rgba(31, 41, 55, 0.5)", // dark:bg-gray-800/50
    border: "#374151", // dark:border-gray-700
    text: {
      primary: "#FFFFFF", // dark:text-white
      secondary: "#9CA3AF", // dark:text-gray-400
      muted: "#9CA3AF", // dark:text-gray-400
      ghost: "rgba(255, 255, 255, 0.05)" // .dev-bg::before, .dev-bg::after
    },
    button: {
      primary: {
        default: "#4F46E5",
        hover: "#4338CA"
      },
      secondary: {
        default: "#E5E7EB", // dark:bg-gray-100
        hover: "#D1D5DB" // dark:hover:bg-gray-200
      }
    },
    logo: {
      ghost: "rgba(99, 102, 241, 0.08)" // .react-logo
    },
    gradient: {
      purple: "rgba(120, 82, 255, 0.1)",
      indigo: "rgba(99, 102, 241, 0.1)"
    }
  }
};

// --------------------------------------------------------
// 반응형 브레이크포인트 정의
// --------------------------------------------------------
const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px"
};

// --------------------------------------------------------
// 폰트 정의
// --------------------------------------------------------
const fonts = {
  body: "Inter, sans-serif",
  code: "Courier New, monospace"
};

// --------------------------------------------------------
// 폰트 크기 정의 (rem 단위)
// --------------------------------------------------------
const fontSizes = {
  xs: "0.75rem", // 12px
  sm: "0.875rem", // 14px
  base: "1rem", // 16px
  lg: "1.125rem", // 18px
  xl: "1.25rem", // 20px
  "2xl": "1.5rem", // 24px
  "3xl": "1.875rem", // 30px
  "4xl": "2.25rem", // 36px
  "5xl": "3rem", // 48px
  "6xl": "3.75rem" // 60px
};

// --------------------------------------------------------
// 믹스인(Mixin)으로 미디어 쿼리 헬퍼 함수 생성
// --------------------------------------------------------
type BreakpointKeys = keyof typeof breakpoints;

export const media = (Object.keys(breakpoints) as BreakpointKeys[]).reduce(
  (acc, label) => {
    acc[label] = (...args: Parameters<typeof css>) => css`
      @media (min-width: ${breakpoints[label]}) {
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

// --------------------------------------------------------
// 테마 객체 및 타입 정의
// --------------------------------------------------------
export const theme = {
  colors,
  breakpoints,
  fonts,
  fontSizes,
  media
};

export type ThemeType = typeof theme;
