import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    *{
        margin: 0;
        padding: 0;
        font-family: ${({ theme }) => theme.typography.family.body};
        font-size: ${({ theme }) => theme.typography.size.body};
    }

`;
