// src/components/SkillBadge/SkillBadge.tsx

import styled from "styled-components";
import type { SkillItem } from "../skills/skills.types";

interface SkillBadgeProps {
  skill: SkillItem;
}

const StyledBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};

  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.md}`};

  border: 1px solid ${({ theme }) => theme.colors.border.normal};
  border-radius: ${({ theme }) => theme.radius.round};
  background: ${({ theme }) => theme.colors.background.section};

  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  font-weight: ${({ theme }) => theme.typography.weight.medium};
  color: ${({ theme }) => theme.colors.text.secondary};

  transition: ${({ theme }) => `
    background ${theme.transitions.fast},
    border-color ${theme.transitions.fast},
    color ${theme.transitions.fast},
    transform ${theme.transitions.fast}
  `};

  svg {
    font-size: 1em;
    flex-shrink: 0;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.white};
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-2px);
  }
`;

export default function SkillBadge({ skill }: SkillBadgeProps) {
  const Icon = skill.icon;

  return (
    <StyledBadge>
      {Icon ? <Icon /> : null}
      {skill.name}
    </StyledBadge>
  );
}
