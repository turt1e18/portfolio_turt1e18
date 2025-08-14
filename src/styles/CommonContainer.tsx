import styled from "styled-components";

export const MainContainer = styled.div`
  max-width: 1152px;
  height: 100vh;
  display: flex;
  flex-direction: column;
  


  background: ${({ theme }) => theme.colors.light.background};
  .dark & {
    background-color: ${({ theme }) => theme.colors.dark.background};
  }
`;
