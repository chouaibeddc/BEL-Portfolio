// src/components/ProjectsSection/ProjectsSection.tsx

import styled from "styled-components";

import SectionLabel from "../../../materials/SectionLabel";
import ProjectCarousel from "../../../assets/projects/ProjectCarousel";
import { SAMPLE_PROJECTS } from "../../../assets/projects/projects.data";
import type { Project } from "../../../assets/projects/projects.types";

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
  gap: ${({ theme }) => theme.spacing.sm};
  max-width: 560px;
  margin-bottom: ${({ theme }) => theme.spacing.xxl};

  @media (max-width: 900px) {
    text-align: center;
    margin-inline: auto;
  }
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

interface ProjectsSectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  projects?: Project[];
  /** Called when a card is activated (click / Enter / Space). Wire this to your router. */
  onSelectProject?: (project: Project) => void;
}

export default function ProjectsSection({
  eyebrow = "Projects",
  title = "Things I Have Built",
  description = "A selection of real-world and personal projects. Click a card to see the full case study.",
  projects = SAMPLE_PROJECTS,
  onSelectProject,
}: ProjectsSectionProps) {
  return (
    <Section>
      <Container>
        <Header>
          <SectionLabel>{eyebrow}</SectionLabel>
          <Heading>{title}</Heading>
          <Description>{description}</Description>
        </Header>

        <ProjectCarousel projects={projects} onSelect={onSelectProject} />
      </Container>
    </Section>
  );
}
