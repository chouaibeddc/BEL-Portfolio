// src/components/SkillsSection/SkillsSection.tsx

import styled from "styled-components";
import { FiCode, FiTerminal } from "react-icons/fi";

import SectionLabel from "../../../materials/SectionLabel";
import SkillCategoryCard from "../../../assets/skills/SkillCategoryCard";
import type { SkillCategory } from "../../../assets/skills/skills.types";

const Section = styled.section`
  padding: ${({ theme }) => theme.spacing.section} 0;
  background: ${({ theme }) => theme.colors.background.body};
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.spacing.container};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.xl};
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  text-align: center;
  max-width: 640px;
  margin: 0 auto ${({ theme }) => theme.spacing.xxl};
`;

const Heading = styled.h2`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h3};
  font-weight: ${({ theme }) => theme.typography.weight.regular};
  color: ${({ theme }) => theme.colors.primary};
  line-height: ${({ theme }) => theme.typography.lineHeight.heading};
  margin: 0;
`;

const Description = styled.p`
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.body};
  line-height: ${({ theme }) => theme.typography.lineHeight.body};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin: 0;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    max-width: 460px;
    margin: 0 auto;
  }
`;

const DEFAULT_CATEGORIES: SkillCategory[] = [
  {
    title: "Web Development",
    icon: FiCode,
    skills: ["React", "HTML", "CSS", "NodeJS", "JEE", "Spring Framework"],
  },
  {
    title: "Languages",
    icon: FiTerminal,
    skills: ["JavaScript", "TypeScript", "Java", "Python", "Go", "C", "C++"],
  },
];

interface SkillsSectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  categories?: SkillCategory[];
}

export default function SkillsSection({
  eyebrow = "What I Know",
  title = "Skills & Technologies",
  description,
  categories = DEFAULT_CATEGORIES,
}: SkillsSectionProps) {
  return (
    <Section>
      <Container>
        <Header>
          <SectionLabel>{eyebrow}</SectionLabel>
          <Heading>{title}</Heading>
          {description ? <Description>{description}</Description> : null}
        </Header>

        <Grid>
          {categories.map((category) => (
            <SkillCategoryCard key={category.title} category={category} />
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
