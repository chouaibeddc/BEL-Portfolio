import styled from "styled-components";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

const StyledSecondaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.lg}`};

  border-radius: ${({ theme }) => theme.radius.sm};

  border: 1.5px solid ${({ theme }) => theme.colors.primary};

  background: transparent;

  color: ${({ theme }) => theme.colors.primary};

  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.body};
  font-weight: ${({ theme }) => theme.typography.weight.medium};

  text-transform: uppercase;
  letter-spacing: 0.08em;

  cursor: pointer;

  transition: all ${({ theme }) => theme.transitions.normal};

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
    box-shadow: ${({ theme }) => theme.shadows.sm};
  }

  &:active {
    transform: translateY(1px);
  }
`;

export default function SecondaryButton({ children, ...props }: Props) {
  return <StyledSecondaryButton {...props}>{children}</StyledSecondaryButton>;
}
