import { ThemeType } from "@/styles/theme";
import styled from "styled-components";

export default function HeroSection() {
  const HeroContainer = styled.div`
    width: 100%;
    height: 700px;

    padding: 96px 0;

    background: #aaa; // 임시
    box-sizing: border-box;

    display: flex;
    flex-direction: column;

    background-color: #1a1c24;
    background-image:
      radial-gradient(
        circle at 15% 50%,
        rgba(120, 82, 255, 0.1) 0%,
        rgba(120, 82, 255, 0.05) 10%,
        rgba(120, 82, 255, 0) 25%
      ),
      radial-gradient(
        circle at 85% 30%,
        rgba(99, 102, 241, 0.1) 0%,
        rgba(99, 102, 241, 0.05) 10%,
        rgba(99, 102, 241, 0) 25%
      );

    border-radius: 16px;
  `;

  return (
    <HeroContainer>
      <></>
    </HeroContainer>
  );
}
