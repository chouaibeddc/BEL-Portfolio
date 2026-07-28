import { useState } from "react";
import styled, { useTheme, keyframes } from "styled-components";
import type { ReactNode } from "react";
import {
  FiExternalLink,
  FiGithub,
  FiBookmark,
  FiChevronLeft,
  FiChevronRight,
  FiBriefcase,
  FiUser,
  FiCode,
  FiClock,
  FiCheckCircle,
  FiPhone,
  FiCheck,
  FiBox,
  FiFile,
} from "react-icons/fi";

import Button from "../../../materials/Button";
import SecondaryButton from "../../../materials/SecondaryButton";
import SectionTitle from "../../../materials/SectionTitle";

// ==================== TYPES ====================
export interface ProjectFeature {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface TechnologyGroup {
  category: string;
  items: string[];
}

export interface Highlight {
  icon: ReactNode;
  value: string;
  label: string;
}

export interface ProjectData {
  category: string;
  title: string;
  subtitle: string;
  description: string;
  liveUrl: string;
  githubUrl: string;
  documentationUrl?: string;
  images: string[];
  videos: string[];
  screenshots: string[];
  details: {
    type: string;
    client: string;
    role: string;
    duration: string;
    completed: string;
    started: string;
    status: string;
    projectType: string;
    teamSize: string;
  };
  overview: string;
  keyFeatures: ProjectFeature[];
  technologies: TechnologyGroup[];
  challenges: string[];
  results: string[];
  highlights: Highlight[];
}

interface ProjectDetailProps {
  project: ProjectData;
}

// ==================== ANIMATIONS ====================
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
`;

const pulseGlow = keyframes`
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(1.05); }
`;

// ==================== STYLED COMPONENTS ====================

const PageContainer = styled.div`
  max-width: ${({ theme }) => theme.spacing.container};
  margin: 0 auto;
  padding: ${({ theme }) => `${theme.spacing.xl} ${theme.spacing.md}`};
  font-family: ${({ theme }) => theme.typography.family.body};
  position: relative;
  overflow-x: hidden;

  /* Subtle Background Shapes */
  &::before {
    content: "";
    position: absolute;
    top: -150px;
    right: -150px;
    width: 500px;
    height: 500px;
    background: radial-gradient(
      circle,
      ${({ theme }) => theme.colors.accent}25 0%,
      transparent 70%
    );
    border-radius: 50%;
    z-index: 0;
    pointer-events: none;
    animation: ${pulseGlow} 8s ease-in-out infinite;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: 10%;
    left: -200px;
    width: 400px;
    height: 400px;
    background: radial-gradient(
      circle,
      ${({ theme }) => theme.colors.primary}15 0%,
      transparent 70%
    );
    border-radius: 50%;
    z-index: 0;
    pointer-events: none;
    animation: ${float} 10s ease-in-out infinite;
  }
`;

const Breadcrumbs = styled.nav`
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  color: ${({ theme }) => theme.colors.text.light};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  position: relative;
  z-index: 1;
  animation: ${fadeInUp} 0.5s ease-out forwards;

  span {
    color: ${({ theme }) => theme.colors.text.secondary};
    margin: 0 ${({ theme }) => theme.spacing.xxs};
  }
`;

const HeaderGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: ${({ theme }) => theme.spacing.xxl};
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
  position: relative;
  z-index: 1;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const TextColumn = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  animation: ${fadeInUp} 0.6s ease-out 0.1s forwards;
  opacity: 0;
`;

const Badge = styled.span`
  display: inline-block;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.background.footer},
    ${({ theme }) => theme.colors.white}
  );
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.typography.size.caption};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
  padding: ${({ theme }) => `${theme.spacing.xxs} ${theme.spacing.sm}`};
  border-radius: ${({ theme }) => theme.radius.round};
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  width: fit-content;
  border: 1px solid ${({ theme }) => theme.colors.border.normal};
  box-shadow: ${({ theme }) => theme.shadows.xs};
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: clamp(36px, 5vw, ${({ theme }) => theme.typography.size.h1});
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0 0 ${({ theme }) => theme.spacing.xs} 0;
  line-height: 1.1;

  /* Subtle gradient text effect */
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.text.primary} 0%,
    ${({ theme }) => theme.colors.primary} 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.h2`
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.h5};
  color: ${({ theme }) => theme.colors.primary};
  font-weight: ${({ theme }) => theme.typography.weight.medium};
  margin: 0 0 ${({ theme }) => theme.spacing.md} 0;
`;

const Description = styled.p`
  font-size: ${({ theme }) => theme.typography.size.bodyLarge};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: ${({ theme }) => theme.typography.lineHeight.body};
  margin: 0 0 ${({ theme }) => theme.spacing.xl} 0;
  max-width: 540px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  align-items: center;
  flex-wrap: wrap;
`;

const IconOnlyButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: 1.5px solid ${({ theme }) => theme.colors.border.normal};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.text.primary};
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.normal};
  font-size: 20px;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.background.section};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.sm};
  }
`;

// --- Carousel ---
const CarouselColumn = styled.div`
  position: relative;
  animation: ${fadeInUp} 0.6s ease-out 0.2s forwards;
  opacity: 0;
`;

const CarouselWrapper = styled.div`
  position: relative;
  background: ${({ theme }) => theme.colors.background.card};
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: ${({ theme }) => theme.spacing.xl};
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 380px;
  box-shadow: ${({ theme }) => theme.shadows.md};
  overflow: hidden;

  /* Subtle grid pattern */
  background-image:
    linear-gradient(
      ${({ theme }) => theme.colors.border.light} 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      ${({ theme }) => theme.colors.border.light} 1px,
      transparent 1px
    );
  background-size: 40px 40px;
`;

const MainImage = styled.img`
  max-width: 100%;
  max-height: 340px;
  object-fit: contain;
  border-radius: ${({ theme }) => theme.radius.sm};
  transition: transform ${({ theme }) => theme.transitions.slow};

  &:hover {
    transform: scale(1.02);
  }
`;

const NavButton = styled.button<{ $position: "left" | "right" }>`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${({ $position }) => ($position === "left" ? "left: 16px;" : "right: 16px;")}
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.colors.border.normal};
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(4px);
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${({ theme }) => theme.transitions.normal};
  z-index: 2;
  box-shadow: ${({ theme }) => theme.shadows.sm};

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-50%) scale(1.1);
  }
`;

const ThumbnailsContainer = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing.lg};
  justify-content: center;
  flex-wrap: wrap;
`;

const Thumbnail = styled.img<{ $isActive: boolean }>`
  width: 90px;
  height: 65px;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.radius.xs};
  border: 2px solid
    ${({ $isActive, theme }) =>
      $isActive ? theme.colors.primary : "transparent"};
  cursor: pointer;
  opacity: ${({ $isActive }) => ($isActive ? 1 : 0.5)};
  transition: all ${({ theme }) => theme.transitions.normal};
  background: ${({ theme }) => theme.colors.background.card};

  &:hover {
    opacity: 1;
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.sm};
  }
`;

// --- Details Bar ---
const DetailsBar = styled.div`
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: ${({ theme }) => `${theme.spacing.lg} ${theme.spacing.xl}`};
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
  position: relative;
  z-index: 1;
  box-shadow: ${({ theme }) => theme.shadows.xs};
  animation: ${fadeInUp} 0.6s ease-out 0.3s forwards;
  opacity: 0;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
    padding: ${({ theme }) => theme.spacing.md};
  }
`;

const DetailItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xxs};
  transition: transform ${({ theme }) => theme.transitions.fast};

  &:hover {
    transform: translateY(-2px);
  }
`;

const DetailLabel = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xxs};
  font-size: ${({ theme }) => theme.typography.size.caption};
  color: ${({ theme }) => theme.colors.text.light};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
  text-transform: uppercase;
  letter-spacing: 0.05em;

  svg {
    font-size: 14px;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const DetailValue = styled.div`
  font-size: ${({ theme }) => theme.typography.size.body};
  color: ${({ theme }) => theme.colors.text.primary};
  font-weight: ${({ theme }) => theme.typography.weight.bold};
`;

const StatusBadge = styled.span`
  background: ${({ theme }) => theme.colors.state.success}15;
  color: ${({ theme }) => theme.colors.state.success};
  padding: 4px 12px;
  border-radius: ${({ theme }) => theme.radius.round};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
  width: fit-content;
  border: 1px solid ${({ theme }) => theme.colors.state.success}30;
`;

// --- Main Content Grid ---
const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: ${({ theme }) => theme.spacing.xxl};
  position: relative;
  z-index: 1;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xxl};
`;

const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

// --- Section Styles ---
const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
  animation: ${fadeInUp} 0.6s ease-out forwards;
  opacity: 0;

  /* Staggered animation delays handled inline or via nth-child if needed, 
     but a general fade-in works beautifully here */
`;

const SectionText = styled.p`
  font-size: ${({ theme }) => theme.typography.size.bodyLarge};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: ${({ theme }) => theme.typography.lineHeight.body};
  margin: 0;
`;

// --- Key Features Grid ---
const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const FeatureCard = styled.div`
  background: ${({ theme }) => theme.colors.background.card};
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: ${({ theme }) => theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  transition: all ${({ theme }) => theme.transitions.normal};
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-6px);
    box-shadow: ${({ theme }) => theme.shadows.md};
    border-color: ${({ theme }) => theme.colors.primary};
  }

  /* Top accent line on hover */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 3px;
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.colors.primary},
      ${({ theme }) => theme.colors.accent}
    );
    transform: scaleX(0);
    transform-origin: left;
    transition: transform ${({ theme }) => theme.transitions.normal};
  }

  &:hover::before {
    transform: scaleX(1);
  }
`;

const FeatureIcon = styled.div`
  font-size: 28px;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
  background: ${({ theme }) => theme.colors.background.section};
  width: 56px;
  height: 56px;
  border-radius: ${({ theme }) => theme.radius.sm};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const FeatureTitle = styled.h4`
  font-size: ${({ theme }) => theme.typography.size.body};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0;
`;

const FeatureDesc = styled.p`
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin: 0;
  line-height: 1.6;
`;

// --- Screenshots & Videos ---
const ScreenshotsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const FeaturedMedia = styled.div`
  position: relative;
  background: ${({ theme }) => theme.colors.background.section};
  border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden;
  aspect-ratio: 16/9;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

const FeaturedImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform ${({ theme }) => theme.transitions.slow};

  &:hover {
    transform: scale(1.03);
  }
`;

const ThumbnailsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${({ theme }) => theme.spacing.md};

  @media (max-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const ThumbCard = styled.div`
  border-radius: ${({ theme }) => theme.radius.sm};
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.normal};
  background: ${({ theme }) => theme.colors.background.card};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: ${({ theme }) => theme.shadows.sm};
    transform: translateY(-3px);
  }
`;

const ThumbImage = styled.img`
  width: 100%;
  aspect-ratio: 16/10;
  object-fit: cover;
`;

// --- Technologies ---
const TechGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const TechCategory = styled.h4`
  font-size: ${({ theme }) => theme.typography.size.body};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;

  &::before {
    content: "";
    display: block;
    width: 4px;
    height: 16px;
    background: ${({ theme }) => theme.colors.primary};
    border-radius: 2px;
  }
`;

const TechTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const TechTag = styled.span`
  background: ${({ theme }) => theme.colors.background.section};
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  padding: ${({ theme }) => `${theme.spacing.xxs} ${theme.spacing.sm}`};
  border-radius: ${({ theme }) => theme.radius.round};
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  transition: all ${({ theme }) => theme.transitions.fast};
  cursor: default;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-2px);
    box-shadow: 0 4px 12px ${({ theme }) => theme.colors.primary}40;
  }
`;

// --- Project Info Table ---
const InfoTable = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: ${({ theme }) => `${theme.spacing.sm} 0`};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.light};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};

  &:last-child {
    border-bottom: none;
  }
`;

const InfoLabel = styled.span`
  color: ${({ theme }) => theme.colors.text.secondary};
  font-weight: ${({ theme }) => theme.typography.weight.medium};
`;

const InfoValue = styled.span`
  color: ${({ theme }) => theme.colors.text.primary};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
`;

// --- Lists (Challenges & Results) ---
const CheckList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const CheckListItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.typography.size.body};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: 1.6;
  padding: ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.radius.sm};
  transition: background ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.background.section};
  }

  svg {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 18px;
    margin-top: 2px;
    flex-shrink: 0;
    background: ${({ theme }) => theme.colors.primary}15;
    padding: 4px;
    border-radius: 50%;
  }
`;

// --- Sidebar Cards ---
const SidebarCard = styled.div`
  background: ${({ theme }) => theme.colors.background.card};
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  border-top: 3px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: ${({ theme }) => theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
  box-shadow: ${({ theme }) => theme.shadows.xs};
  transition:
    box-shadow ${({ theme }) => theme.transitions.normal},
    transform ${({ theme }) => theme.transitions.normal};
  animation: ${fadeInUp} 0.6s ease-out forwards;
  opacity: 0;

  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.md};
    transform: translateY(-2px);
  }
`;

const SidebarTitle = styled.h3`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h5};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0;
  padding-bottom: ${({ theme }) => theme.spacing.sm};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.light};
`;

const SidebarInfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  padding: ${({ theme }) => `${theme.spacing.xxs} 0`};

  svg {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 16px;
    width: 16px;
    flex-shrink: 0;
  }
`;

const SidebarInfoLabel = styled.span`
  color: ${({ theme }) => theme.colors.text.secondary};
  width: 100px;
  flex-shrink: 0;
`;

const SidebarInfoValue = styled.span`
  color: ${({ theme }) => theme.colors.text.primary};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
`;

const SidebarButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-top: ${({ theme }) => theme.spacing.sm};
`;

const FullWidthButton = styled(Button)`
  width: 100%;
  justify-content: center;
`;

const FullWidthSecondaryButton = styled(SecondaryButton)`
  width: 100%;
  justify-content: center;
`;

// --- Highlights ---
const HighlightsGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const HighlightItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.radius.sm};
  transition: background ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.background.section};
  }
`;

const HighlightIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.background.section},
    ${({ theme }) => theme.colors.white}
  );
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: ${({ theme }) => theme.colors.primary};
  flex-shrink: 0;
  box-shadow: ${({ theme }) => theme.shadows.xs};
`;

const HighlightValue = styled.div`
  font-size: ${({ theme }) => theme.typography.size.h6};
  font-weight: ${({ theme }) => theme.typography.weight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  line-height: 1.2;
`;

const HighlightLabel = styled.div`
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

// ==================== COMPONENT ====================

export default function ProjectDetail({ project }: ProjectDetailProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const theme = useTheme();

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setActiveImageIndex(
      (prev) => (prev - 1 + project.images.length) % project.images.length,
    );
  };

  return (
    <PageContainer>
      {/* Breadcrumbs */}
      <Breadcrumbs>
        Home <span>›</span> Portfolio <span>›</span> {project.title}
      </Breadcrumbs>

      {/* Header Section */}
      <HeaderGrid>
        <TextColumn>
          <Badge>{project.category}</Badge>
          <Title>{project.title}</Title>
          <Subtitle>{project.subtitle}</Subtitle>
          <Description>{project.description}</Description>

          <ButtonGroup>
            <Button>
              Live Demo <FiExternalLink style={{ marginLeft: 8 }} />
            </Button>
            <SecondaryButton>
              View on Github <FiGithub style={{ marginLeft: 8 }} />
            </SecondaryButton>
            <IconOnlyButton aria-label="Bookmark project">
              <FiBookmark />
            </IconOnlyButton>
          </ButtonGroup>
        </TextColumn>

        <CarouselColumn>
          <CarouselWrapper>
            <NavButton
              $position="left"
              onClick={prevImage}
              aria-label="Previous image"
            >
              <FiChevronLeft />
            </NavButton>
            <MainImage
              src={project.images[activeImageIndex]}
              alt={`${project.title} screenshot`}
            />
            <NavButton
              $position="right"
              onClick={nextImage}
              aria-label="Next image"
            >
              <FiChevronRight />
            </NavButton>
          </CarouselWrapper>

          <ThumbnailsContainer>
            {project.images.map((img, index) => (
              <Thumbnail
                key={index}
                src={img}
                $isActive={index === activeImageIndex}
                onClick={() => setActiveImageIndex(index)}
                alt={`Thumbnail ${index + 1}`}
              />
            ))}
          </ThumbnailsContainer>
        </CarouselColumn>
      </HeaderGrid>

      {/* Details Bar */}
      <DetailsBar>
        <DetailItem>
          <DetailLabel>
            <FiBriefcase /> Type
          </DetailLabel>
          <DetailValue>{project.details.type}</DetailValue>
        </DetailItem>
        <DetailItem>
          <DetailLabel>
            <FiUser /> Client
          </DetailLabel>
          <DetailValue>{project.details.client}</DetailValue>
        </DetailItem>
        <DetailItem>
          <DetailLabel>
            <FiCode /> Role
          </DetailLabel>
          <DetailValue>{project.details.role}</DetailValue>
        </DetailItem>
        <DetailItem>
          <DetailLabel>
            <FiClock /> Duration
          </DetailLabel>
          <DetailValue>{project.details.duration}</DetailValue>
        </DetailItem>
        <DetailItem>
          <DetailLabel>
            <FiCheckCircle /> Completed
          </DetailLabel>
          <DetailValue>{project.details.completed}</DetailValue>
        </DetailItem>
        <DetailItem>
          <DetailLabel>
            <FiCheckCircle /> Status
          </DetailLabel>
          <StatusBadge>{project.details.status}</StatusBadge>
        </DetailItem>
      </DetailsBar>

      {/* Main Content Grid */}
      <ContentGrid>
        <MainContent>
          {/* Overview */}
          <Section style={{ animationDelay: "0.1s" }}>
            <SectionTitle>Overview</SectionTitle>
            <SectionText>{project.overview}</SectionText>
          </Section>

          {/* Key Features */}
          <Section style={{ animationDelay: "0.2s" }}>
            <SectionTitle>Key Features</SectionTitle>
            <FeaturesGrid>
              {project.keyFeatures.map((feature, index) => (
                <FeatureCard key={index}>
                  <FeatureIcon>{feature.icon}</FeatureIcon>
                  <FeatureTitle>{feature.title}</FeatureTitle>
                  <FeatureDesc>{feature.description}</FeatureDesc>
                </FeatureCard>
              ))}
            </FeaturesGrid>
          </Section>

          {/* Screenshots & Videos */}
          <Section style={{ animationDelay: "0.3s" }}>
            <SectionTitle>Screenshots & Videos</SectionTitle>
            <ScreenshotsSection>
              {project.videos.length > 0 ? (
                <>
                  <FeaturedMedia>
                    <video
                      controls
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: theme.radius.md,
                      }}
                      poster={project.screenshots[0] || project.images[0]}
                    >
                      <source src={project.videos[0]} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </FeaturedMedia>
                  {project.videos.length > 1 && (
                    <ThumbnailsGrid>
                      {project.videos.slice(1).map((video, index) => (
                        <ThumbCard key={index}>
                          <video
                            src={video}
                            style={{
                              width: "100%",
                              aspectRatio: "16/10",
                              objectFit: "cover",
                            }}
                          />
                        </ThumbCard>
                      ))}
                    </ThumbnailsGrid>
                  )}
                </>
              ) : (
                <>
                  <FeaturedMedia>
                    <FeaturedImage
                      src={project.screenshots[0] || project.images[0]}
                      alt="Featured screenshot"
                    />
                  </FeaturedMedia>
                  <ThumbnailsGrid>
                    {project.screenshots.slice(1).map((img, index) => (
                      <ThumbCard key={index}>
                        <ThumbImage src={img} alt={`Screenshot ${index + 2}`} />
                      </ThumbCard>
                    ))}
                  </ThumbnailsGrid>
                </>
              )}
            </ScreenshotsSection>
          </Section>

          {/* Technologies Used */}
          <Section style={{ animationDelay: "0.4s" }}>
            <SectionTitle>Technologies Used</SectionTitle>
            {project.technologies.map((group, index) => (
              <TechGroup key={index}>
                <TechCategory>{group.category}</TechCategory>
                <TechTags>
                  {group.items.map((item, i) => (
                    <TechTag key={i}>{item}</TechTag>
                  ))}
                </TechTags>
              </TechGroup>
            ))}
          </Section>

          {/* Challenges & Results */}
          <Section style={{ animationDelay: "0.5s" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "32px",
              }}
            >
              <div>
                <SectionTitle>Challenges</SectionTitle>
                <CheckList>
                  {project.challenges.map((challenge, index) => (
                    <CheckListItem key={index}>
                      <FiCheck />
                      {challenge}
                    </CheckListItem>
                  ))}
                </CheckList>
              </div>

              <div>
                <SectionTitle>Results</SectionTitle>
                <CheckList>
                  {project.results.map((result, index) => (
                    <CheckListItem key={index}>
                      <FiCheck />
                      {result}
                    </CheckListItem>
                  ))}
                </CheckList>
              </div>
            </div>
          </Section>
        </MainContent>

        {/* Sidebar */}
        <Sidebar>
          {/* Quick Info */}
          <SidebarCard style={{ animationDelay: "0.2s" }}>
            <SidebarTitle>Quick Info</SidebarTitle>
            <SidebarInfoRow>
              <FiPhone />
              <SidebarInfoLabel>Type</SidebarInfoLabel>
              <SidebarInfoValue>{project.details.type}</SidebarInfoValue>
            </SidebarInfoRow>
            <SidebarInfoRow>
              <FiCheck />
              <SidebarInfoLabel>Client</SidebarInfoLabel>
              <SidebarInfoValue>{project.details.client}</SidebarInfoValue>
            </SidebarInfoRow>
            <SidebarInfoRow>
              <FiBox />
              <SidebarInfoLabel>Role</SidebarInfoLabel>
              <SidebarInfoValue>{project.details.role}</SidebarInfoValue>
            </SidebarInfoRow>
            <SidebarInfoRow>
              <FiClock />
              <SidebarInfoLabel>Duration</SidebarInfoLabel>
              <SidebarInfoValue>{project.details.duration}</SidebarInfoValue>
            </SidebarInfoRow>
            <SidebarInfoRow>
              <FiCheckCircle />
              <SidebarInfoLabel>Status</SidebarInfoLabel>
              <StatusBadge>{project.details.status}</StatusBadge>
            </SidebarInfoRow>

            <SidebarButtonGroup>
              <FullWidthButton>
                Live Demo <FiExternalLink style={{ marginLeft: 8 }} />
              </FullWidthButton>
              <FullWidthSecondaryButton>
                View on Github <FiGithub style={{ marginLeft: 8 }} />
              </FullWidthSecondaryButton>
              {project.documentationUrl && (
                <FullWidthSecondaryButton>
                  Documentation <FiFile style={{ marginLeft: 8 }} />
                </FullWidthSecondaryButton>
              )}
            </SidebarButtonGroup>
          </SidebarCard>

          {/* Project Information Card */}
          <SidebarCard style={{ animationDelay: "0.3s" }}>
            <SidebarTitle>Project Information</SidebarTitle>
            <InfoTable>
              <InfoRow>
                <InfoLabel>Category</InfoLabel>
                <InfoValue>Web Application</InfoValue>
              </InfoRow>
              <InfoRow>
                <InfoLabel>Project Type</InfoLabel>
                <InfoValue>{project.details.projectType}</InfoValue>
              </InfoRow>
              <InfoRow>
                <InfoLabel>Team Size</InfoLabel>
                <InfoValue>{project.details.teamSize}</InfoValue>
              </InfoRow>
              <InfoRow>
                <InfoLabel>Started</InfoLabel>
                <InfoValue>{project.details.started}</InfoValue>
              </InfoRow>
            </InfoTable>
          </SidebarCard>

          {/* Technologies Sidebar */}
          <SidebarCard style={{ animationDelay: "0.4s" }}>
            <SidebarTitle>Technologies</SidebarTitle>
            {project.technologies.map((group, index) => (
              <TechGroup key={index}>
                <TechCategory>{group.category}</TechCategory>
                <TechTags>
                  {group.items.map((item, i) => (
                    <TechTag key={i}>{item}</TechTag>
                  ))}
                </TechTags>
              </TechGroup>
            ))}
          </SidebarCard>

          {/* Highlights */}
          <SidebarCard style={{ animationDelay: "0.5s" }}>
            <SidebarTitle>Highlights</SidebarTitle>
            <HighlightsGrid>
              {project.highlights.map((highlight, index) => (
                <HighlightItem key={index}>
                  <HighlightIcon>{highlight.icon}</HighlightIcon>
                  <div>
                    <HighlightValue>{highlight.value}</HighlightValue>
                    <HighlightLabel>{highlight.label}</HighlightLabel>
                  </div>
                </HighlightItem>
              ))}
            </HighlightsGrid>
          </SidebarCard>
        </Sidebar>
      </ContentGrid>
    </PageContainer>
  );
}
