"use client";

import React from "react";
import { ThemeProvider } from "styled-components";
import { theme } from "@/styles/theme";

export default function StyledComponentsProvider({
  children
}: {
  children: React.ReactNode;
}) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
