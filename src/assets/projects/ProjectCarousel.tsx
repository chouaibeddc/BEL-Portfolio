// src/components/ProjectsSection/ProjectCarousel.tsx

import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import ProjectCard from "./ProjectCard";
import type { Project } from "./projects.types";

interface ProjectCarouselProps {
  projects: Project[];
  onSelect?: (project: Project) => void;
}

const Wrapper = styled.div`
  position: relative;
`;

const Track = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.lg};

  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-left: ${({ theme }) => theme.spacing.xl};

  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.xl} ${theme.spacing.lg}`};
  margin: 0 -${({ theme }) => theme.spacing.xl};

  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

const NavButton = styled.button<{ $side: "left" | "right" }>`
  position: absolute;
  top: 40%;
  ${({ $side }) => ($side === "left" ? "left: -8px;" : "right: -8px;")}
  transform: translateY(-50%);
  z-index: 2;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.radius.circle};
  border: none;

  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.text.inverse};
  box-shadow: ${({ theme }) => theme.shadows.sm};

  font-size: 20px;
  cursor: pointer;

  transition: ${({ theme }) => `
    background ${theme.transitions.fast},
    opacity ${theme.transitions.fast}
  `};

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.primaryLight};
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }

  @media (max-width: 700px) {
    width: 36px;
    height: 36px;
    font-size: 16px;
  }
`;

export default function ProjectCarousel({ projects, onSelect }: ProjectCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    const track = trackRef.current;
    if (!track) return;

    const maxScrollLeft = track.scrollWidth - track.clientWidth;
    setCanScrollLeft(track.scrollLeft > 4);
    setCanScrollRight(track.scrollLeft < maxScrollLeft - 4);
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projects]);

  const scrollByDirection = (direction: "left" | "right") => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>("[data-project-card]");
    const step = card ? card.offsetWidth + 24 : track.clientWidth * 0.8;

    track.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  return (
    <Wrapper>
      <NavButton
        type="button"
        $side="left"
        onClick={() => scrollByDirection("left")}
        disabled={!canScrollLeft}
        aria-label="Show previous projects"
      >
        <FiChevronLeft />
      </NavButton>

      <Track ref={trackRef} onScroll={updateScrollState} role="list">
        {projects.map((project) => (
          <div key={project.id} data-project-card role="listitem">
            <ProjectCard project={project} onSelect={onSelect} />
          </div>
        ))}
      </Track>

      <NavButton
        type="button"
        $side="right"
        onClick={() => scrollByDirection("right")}
        disabled={!canScrollRight}
        aria-label="Show more projects"
      >
        <FiChevronRight />
      </NavButton>
    </Wrapper>
  );
}
