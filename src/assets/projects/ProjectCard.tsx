// src/components/ProjectsSection/ProjectCard.tsx

import styled from "styled-components";
import { FiArrowUpRight } from "react-icons/fi";

import type { Project } from "./projects.types";
import { useTranslation } from "react-i18next";

interface ProjectCardProps {
  project: Project;
  onSelect?: (project: Project) => void;
}

const CardButton = styled.article`
  position: relative;
  flex: 0 0 auto;

  width: 260px;
  aspect-ratio: 1 / 1;

  border-radius: ${({ theme }) => theme.radius.lg};
  overflow: hidden;
  cursor: pointer;

  background: ${({ theme }) => theme.colors.background.footer};
  box-shadow: ${({ theme }) => theme.shadows.xs};

  scroll-snap-align: start;

  transition: ${({ theme }) => `
    box-shadow ${theme.transitions.normal},
    transform ${theme.transitions.normal}
  `};

  &:hover,
  &:focus-visible {
    box-shadow: ${({ theme }) => theme.shadows.md};
    transform: translateY(-4px);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 3px;
  }

  @media (max-width: 600px) {
    width: 220px;
  }
`;

const Image = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;

  transition: transform ${({ theme }) => theme.transitions.slow};

  ${CardButton}:hover &,
  ${CardButton}:focus-visible & {
    transform: scale(1.06);
  }
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    ${({ theme }) => theme.colors.background.overlay} 0%,
    rgba(6, 38, 40, 0.15) 55%,
    rgba(6, 38, 40, 0) 75%
  );
`;

const KindBadge = styled.span<{ $kind: Project["kind"] }>`
  position: absolute;
  top: ${({ theme }) => theme.spacing.sm};
  left: ${({ theme }) => theme.spacing.sm};

  padding: ${({ theme }) => `${theme.spacing.xxs} ${theme.spacing.sm}`};
  border-radius: ${({ theme }) => theme.radius.round};

  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme, $kind }) =>
    $kind === "real" ? theme.colors.primary : theme.colors.text.secondary};

  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.caption};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
  text-transform: uppercase;
  letter-spacing: 0.06em;
`;

const CtaBubble = styled.span`
  position: absolute;
  top: ${({ theme }) => theme.spacing.sm};
  right: ${({ theme }) => theme.spacing.sm};

  display: flex;
  align-items: center;
  justify-content: center;

  width: 32px;
  height: 32px;
  border-radius: ${({ theme }) => theme.radius.circle};

  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.primary};
  font-size: 16px;

  opacity: 0;
  transform: translate(-4px, 4px);

  transition: ${({ theme }) => `
    opacity ${theme.transitions.normal},
    transform ${theme.transitions.normal}
  `};

  ${CardButton}:hover &,
  ${CardButton}:focus-visible & {
    opacity: 1;
    transform: translate(0, 0);
  }
`;

const Content = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;

  padding: ${({ theme }) => theme.spacing.md};

  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const Title = styled.h3`
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.bodyLarge};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
  color: ${({ theme }) => theme.colors.white};
  margin: 0;
`;

const Subtitle = styled.p`
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.caption};
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.4;
  margin: 0;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const TechRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xxs};
  margin-top: ${({ theme }) => theme.spacing.xxs};
`;

const TechChip = styled.span`
  padding: 2px ${({ theme }) => theme.spacing.xs};
  border-radius: ${({ theme }) => theme.radius.round};
  border: 1px solid rgba(255, 255, 255, 0.35);

  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.caption};
  color: ${({ theme }) => theme.colors.white};
`;

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const handleActivate = () => onSelect?.(project);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleActivate();
    }
  };

  const { t } = useTranslation();

  return (
    <CardButton
      role="button"
      tabIndex={0}
      aria-label={`View details for ${project.title}`}
      onClick={handleActivate}
      onKeyDown={handleKeyDown}
    >
      <Image src={project.imageUrl} alt={project.title} loading="lazy" />
      <Overlay />

      <KindBadge $kind={project.kind}>
        {project.kind === "real" ? t("Projects Real") : t("Projects Personal")}
      </KindBadge>

      <CtaBubble aria-hidden="true">
        <FiArrowUpRight />
      </CtaBubble>

      <Content>
        <Title>{project.title}</Title>
        <Subtitle>{project.subtitle}</Subtitle>
        <TechRow>
          {project.technologies.slice(0, 4).map((tech) => (
            <TechChip key={tech}>{tech}</TechChip>
          ))}
        </TechRow>
      </Content>
    </CardButton>
  );
}
