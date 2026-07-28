// src/components/TextInput/TextInput.tsx

import styled from "styled-components";
import type { InputHTMLAttributes } from "react";

const StyledInput = styled.input`
  width: 100%;

  padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.lg}`};

  border: none;
  outline: 1px solid ${({ theme }) => theme.colors.accent};
  border-radius: ${({ theme }) => theme.radius.sm};

  background: ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.xs};

  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.body};
  color: ${({ theme }) => theme.colors.text.primary};

  transition: ${({ theme }) => `
    box-shadow ${theme.transitions.normal},
    background ${theme.transitions.normal}
  `};

  &::placeholder {
    color: ${({ theme }) => theme.colors.text.light};
  }

  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.sm};
  }

  &:focus {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.sm};
    background: ${({ theme }) => theme.colors.background.section};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export default function TextInput(
  props: InputHTMLAttributes<HTMLInputElement>,
) {
  return <StyledInput {...props} />;
}
