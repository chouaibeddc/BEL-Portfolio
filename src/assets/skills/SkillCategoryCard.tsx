// src/components/SkillsSection/SkillCategoryCard.tsx

import styled from "styled-components";
import SkillBadge from "./SkillBadge";
import type { SkillCategory } from "./skills.types";
import renderIcon from "../../functions/renderIcon";

interface SkillCategoryCardProps {
  category: SkillCategory;
}

const Card = styled.article`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};

  padding: ${({ theme }) => theme.spacing.xl};

  background: ${({ theme }) => theme.colors.background.card};
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadows.xs};

  transition: ${({ theme }) => `
    box-shadow ${theme.transitions.normal},
    transform ${theme.transitions.normal}
  `};

  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.md};
    transform: translateY(-4px);
  }
`;

const IconBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 48px;
  height: 48px;

  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.text.inverse};
  font-size: 22px;
`;

const CategoryTitle = styled.h3`
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.h6};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0;
`;

const BadgeList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const SKILL_CATEGORY_ICON_SIZE = 23;
export default function SkillCategoryCard({
  category,
}: SkillCategoryCardProps) {
  return (
    <Card>
      {category.icon ? (
        <IconBadge>
          {renderIcon(category.icon, SKILL_CATEGORY_ICON_SIZE)}
        </IconBadge>
      ) : null}

      <CategoryTitle>{category.title}</CategoryTitle>

      <BadgeList>
        {category.skills.map((skill: string) => {
          return <SkillBadge skill={skill} />;
        })}
      </BadgeList>
    </Card>
  );
}
