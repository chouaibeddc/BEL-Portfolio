import { useState } from "react";
import styled, { useTheme } from "styled-components";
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

// ==================== STYLED COMPONENTS ====================

const PageContainer = styled.div`
  max-width: ${({ theme }) => theme.spacing.container};
  margin: 0 auto;
  padding: ${({ theme }) => `${theme.spacing.xl} ${theme.spacing.md}`};
  font-family: ${({ theme }) => theme.typography.family.body};
`;

const Breadcrumbs = styled.nav`
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  color: ${({ theme }) => theme.colors.text.light};
  margin-bottom: ${({ theme }) => theme.spacing.xl};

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

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const TextColumn = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const Badge = styled.span`
  display: inline-block;
  background: ${({ theme }) => theme.colors.background.footer};
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.typography.size.caption};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
  padding: ${({ theme }) => `${theme.spacing.xxs} ${theme.spacing.sm}`};
  border-radius: ${({ theme }) => theme.radius.xs};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  width: fit-content;
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h1};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0 0 ${({ theme }) => theme.spacing.xs} 0;
  line-height: 1.1;
`;

const Subtitle = styled.h2`
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.h5};
  color: ${({ theme }) => theme.colors.primary};
  font-weight: ${({ theme }) => theme.typography.weight.medium};
  margin: 0 0 ${({ theme }) => theme.spacing.md} 0;
`;

const Description = styled.p`
  font-size: ${({ theme }) => theme.typography.size.body};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: ${({ theme }) => theme.typography.lineHeight.body};
  margin: 0 0 ${({ theme }) => theme.spacing.xl} 0;
  max-width: 500px;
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
  background: transparent;
  color: ${({ theme }) => theme.colors.text.primary};
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.normal};
  font-size: 20px;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.background.section};
  }
`;

// --- Carousel ---
const CarouselColumn = styled.div`
  position: relative;
`;

const CarouselWrapper = styled.div`
  position: relative;
  background: ${({ theme }) => theme.colors.background.section};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: ${({ theme }) => theme.spacing.xl};
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 380px;
`;

const MainImage = styled.img`
  max-width: 100%;
  max-height: 340px;
  object-fit: contain;
  border-radius: ${({ theme }) => theme.radius.sm};
`;

const NavButton = styled.button<{ $position: "left" | "right" }>`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${({ $position }) =>
    $position === "left" ? "left: -20px;" : "right: -20px;"}
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1.5px solid ${({ theme }) => theme.colors.border.normal};
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${({ theme }) => theme.transitions.normal};
  z-index: 2;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const ThumbnailsContainer = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing.lg};
  justify-content: center;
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
  opacity: ${({ $isActive }) => ($isActive ? 1 : 0.6)};
  transition: all ${({ theme }) => theme.transitions.normal};
  background: ${({ theme }) => theme.colors.background.card};

  &:hover {
    opacity: 1;
  }
`;

// --- Details Bar ---
const DetailsBar = styled.div`
  background: ${({ theme }) => theme.colors.background.section};
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.xl};
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing.xxl};

  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const DetailItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xxs};
`;

const DetailLabel = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xxs};
  font-size: ${({ theme }) => theme.typography.size.caption};
  color: ${({ theme }) => theme.colors.text.light};
  font-weight: ${({ theme }) => theme.typography.weight.medium};
  text-transform: uppercase;
  letter-spacing: 0.05em;

  svg {
    font-size: 14px;
  }
`;

const DetailValue = styled.div`
  font-size: ${({ theme }) => theme.typography.size.body};
  color: ${({ theme }) => theme.colors.text.primary};
  font-weight: ${({ theme }) => theme.typography.weight.medium};
`;

const StatusBadge = styled.span`
  background: #e8f5e9;
  color: ${({ theme }) => theme.colors.state.success};
  padding: 4px 12px;
  border-radius: 20px;
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
  width: fit-content;
`;

// --- Main Content Grid ---
const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: ${({ theme }) => theme.spacing.xxl};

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
`;

const SectionTitle = styled.h3`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h5};
  color: ${({ theme }) => theme.colors.primary};
  margin: 0;
`;

const SectionText = styled.p`
  font-size: ${({ theme }) => theme.typography.size.body};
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
  background: ${({ theme }) => theme.colors.background.section};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: ${({ theme }) => theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const FeatureIcon = styled.div`
  font-size: 24px;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.xxs};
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
  line-height: 1.5;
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
`;

const FeaturedImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

// const PlayButton = styled.div`
//   position: absolute;
//   width: 72px;
//   height: 72px;
//   border-radius: 50%;
//   background: rgba(255, 255, 255, 0.95);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   font-size: 28px;
//   color: ${({ theme }) => theme.colors.primary};
//   cursor: pointer;
//   box-shadow: ${({ theme }) => theme.shadows.md};
//   transition: transform ${({ theme }) => theme.transitions.normal};

//   &:hover {
//     transform: scale(1.1);
//   }
// `;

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

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: ${({ theme }) => theme.shadows.sm};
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
`;

const TechCategory = styled.h4`
  font-size: ${({ theme }) => theme.typography.size.body};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
  color: ${({ theme }) => theme.colors.primary};
  margin: 0;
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
  border-radius: ${({ theme }) => theme.radius.xs};
  border: 1px solid ${({ theme }) => theme.colors.border.light};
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
  font-weight: ${({ theme }) => theme.typography.weight.medium};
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
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: 1.5;

  svg {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 14px;
    margin-top: 3px;
    flex-shrink: 0;
  }
`;

// --- Sidebar Cards ---
const SidebarCard = styled.div`
  background: ${({ theme }) => theme.colors.background.card};
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: ${({ theme }) => theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const SidebarTitle = styled.h3`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h6};
  color: ${({ theme }) => theme.colors.primary};
  margin: 0;
`;

const SidebarInfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  padding: ${({ theme }) => `${theme.spacing.xxs} 0`};

  svg {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 14px;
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
  font-weight: ${({ theme }) => theme.typography.weight.medium};
`;

const SidebarButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const FullWidthButton = styled(Button)`
  width: 100%;
`;

const FullWidthSecondaryButton = styled(SecondaryButton)`
  width: 100%;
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
`;

const HighlightIcon = styled.div`
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.background.section};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: ${({ theme }) => theme.colors.primary};
  flex-shrink: 0;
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

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setActiveImageIndex(
      (prev) => (prev - 1 + project.images.length) % project.images.length,
    );
  };

  const theme = useTheme();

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
              {/* as="a"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer" */}
              Live Demo <FiExternalLink style={{ marginLeft: 8 }} />
            </Button>
            <SecondaryButton>
              {/* as="a"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noref<errer" */}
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
          <Section>
            <SectionTitle>Overview</SectionTitle>
            <SectionText>{project.overview}</SectionText>
          </Section>

          {/* Key Features */}
          <Section>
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
          <Section>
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
          <Section>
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

          {/* Challenges & Results - Full Width */}
          <Section>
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
          <SidebarCard>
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
              <FiCheck />
              <SidebarInfoLabel>Completed</SidebarInfoLabel>
              <SidebarInfoValue>{project.details.completed}</SidebarInfoValue>
            </SidebarInfoRow>
            <SidebarInfoRow>
              <FiCheckCircle />
              <SidebarInfoLabel>Status</SidebarInfoLabel>
              <StatusBadge>{project.details.status}</StatusBadge>
            </SidebarInfoRow>

            <SidebarButtonGroup>
              <FullWidthButton
              // as="a"
              // href={project.liveUrl}
              // target="_blank"
              // rel="noopener noreferrer"
              >
                Live Demo <FiExternalLink style={{ marginLeft: 8 }} />
              </FullWidthButton>
              <FullWidthSecondaryButton
              // as="a"
              // href={project.githubUrl}
              // target="_blank"
              // rel="noopener noreferrer"
              >
                View on Github <FiGithub style={{ marginLeft: 8 }} />
              </FullWidthSecondaryButton>
              {project.documentationUrl && (
                <FullWidthSecondaryButton
                //   as="a"
                //   href={project.documentationUrl}
                //   target="_blank"
                //   rel="noopener noreferrer"
                >
                  Documentation <FiFile style={{ marginLeft: 8 }} />
                </FullWidthSecondaryButton>
              )}
            </SidebarButtonGroup>
          </SidebarCard>
          {/* Project Information Card */}
          <SidebarCard>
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
          {/* Technologies */}
          <SidebarCard>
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
          <SidebarCard>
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
