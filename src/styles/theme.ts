// src/styles/theme.ts
export const theme = {
  colors: {
    primary: "#0070f3",
    secondary: "#1c1c1e",
    background: "#ffffff",
    text: "#000000"
  },
  // 반응형 브레이크포인트
  // 이 예시에서는 600px 미만은 모바일, 600px 이상은 태블릿, 900px 이상은 데스크톱으로 가정합니다.
  breakpoints: {
    mobile: "600px",
    tablet: "900px",
    desktop: "1200px"
  }
};

// styled-components의 타입 추론을 위해 ThemeType을 export합니다.
export type ThemeType = typeof theme;
