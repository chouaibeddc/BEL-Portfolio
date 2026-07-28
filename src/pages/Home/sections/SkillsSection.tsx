// src/components/SkillsSection/SkillsSection.tsx

import styled from "styled-components";
import SectionLabel from "../../../materials/SectionLabel";
import SkillCategoryCard from "../../../assets/skills/SkillCategoryCard";
import type { SkillCategory } from "../../../assets/skills/skills.types";
import SectionTitle from "../../../materials/SectionTitle";
import { useTranslation } from "react-i18next";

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

type SkillsCategorysArray = Array<SkillCategory>;

export default function SkillsSection() {
  const { t } = useTranslation();
  const categories: SkillsCategorysArray = t("Skills", {
    returnObjects: true,
  }) as SkillsCategorysArray;
  return (
    <Section>
      <Container>
        <Header>
          <SectionLabel>{t("Skills Section Label")}</SectionLabel>
          <SectionTitle>{t("Skills Section Title")}</SectionTitle>
          <Description>{t("Skills Description")}</Description>
        </Header>

        <Grid>
          {categories.map((category: SkillCategory) => (
            <SkillCategoryCard key={category.title} category={category} />
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
