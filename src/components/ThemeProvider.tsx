"use client";

import React, { useState, useEffect } from "react";
import { ThemeProvider } from "styled-components";
import { lightTheme, darkTheme, ThemeType } from "@/styles/theme";
import { GlobalStyle } from "@/styles/GlobalStyle";

export default function StyledComponentsProvider({
  children
}: {
  children: React.ReactNode;
}) {
  // 기본 테마를 라이트로 설정하고 상태로 관리합니다.
  const [isDarkMode, setIsDarkMode] = useState(false);

  // 로컬 스토리지 또는 시스템 설정을 통해 초기값을 설정합니다.
  // 이 useEffect는 컴포넌트가 처음 렌더링될 때만 실행됩니다.
  useEffect(() => {
    const storedTheme = localStorage.getItem("themeMode");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    // 로컬 스토리지에 설정값이 있으면 그 값을 따르고,
    // 없으면 시스템 설정을 따릅니다.
    if (storedTheme === "dark") {
      setIsDarkMode(true);
    } else if (storedTheme === "light") {
      setIsDarkMode(false);
    } else if (prefersDark) {
      setIsDarkMode(true);
    }
  }, []);

  // 테마를 토글하는 함수를 정의합니다.
  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    // 변경된 테마 설정을 로컬 스토리지에 저장합니다.
    localStorage.setItem("themeMode", newMode ? "dark" : "light");
  };

  // 현재 상태에 따라 적용할 테마 객체를 선택합니다.
  const currentTheme: ThemeType = isDarkMode ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={currentTheme}>
      <GlobalStyle theme={currentTheme} />
      {/* 테마 변경 버튼을 여기에 추가합니다.
      <button
        onClick={toggleTheme}
        style={{
          position: "fixed",
          bottom: "2rem",
          right: "2rem",
          zIndex: 100
        }}
      >
        {isDarkMode ? "🌞 밝아질게" : "🌙 까매질게"}
      </button> */}
      {children}
    </ThemeProvider>
  );
}
