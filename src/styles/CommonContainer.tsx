import styled from "styled-components";
import { media } from "./theme";

export const ControlBox = styled.div`
  width: 100%;
  height: fit-content;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;

  /* 디자인 기준인 32px를 rem으로 변환하여 기본 패딩으로 적용 */
  padding: 2rem;

  /* 1536px (2xl) 이상일 때 최대 너비(1152px) 적용 */
  ${media["2xl"]`
    max-width: 72rem;
  `}

  background-color: ${({ theme }) => theme.colors.background};
  transition:
    background-color 0.3s ease,
    color 0.3s ease;
`;

export const MainContainer = styled.div`
  width: 100%;
  height: fit-content;
  margin-left: auto;
  margin-right: auto;

  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: flex-start;
`;

export const HeaderContainer = styled.div`
  width: 100%;
  height: 28px;

  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;

  box-sizing: border-box;
  border: 1px solid #111;

  background: #aaa; // 임시 표시용
`;

export const FootrtCotainer = styled.div`
  width: 100%;
  height: 73px;

  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;

  box-sizing: border-box;
  border: 1px solid #111;

  padding-top: 33px;

  background: #aaa; // 임시 표시용
`;
