import { FaReact } from "react-icons/fa";
import { SiPython } from "react-icons/si";
import styled from "styled-components";
import SectionLabel from "../../../materials/SectionLabel";

interface DecorativeCircleProps {
  $size: string;
  $top?: string;
  $left?: string;
  $right?: string;
  $bottom?: string;
  $bgColor?: string;
}

const AboutSection = styled.section`
  padding: ${({ theme }) => theme.spacing.section} 0;
  background-color: ${({ theme }) => theme.colors.background.body};
  overflow: hidden;
  position: relative;
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.spacing.container};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.xl};
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.xxl};
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const ImageWrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 500px;
`;

const ProfileImage = styled.img`
  width: 100%;
  max-width: 400px;
  border-radius: ${({ theme }) => theme.radius.lg};
  object-fit: cover;
  position: relative;
  z-index: 2;
  box-shadow: ${({ theme }) => theme.shadows.lg};
`;

const DecorativeCircle = styled.div<DecorativeCircleProps>`
  position: absolute;
  width: ${({ $size }) => $size};
  height: ${({ $size }) => $size};
  border-radius: ${({ theme }) => theme.radius.circle};
  background-color: ${({ $bgColor, theme }) =>
    $bgColor || theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 5;
  top: ${({ $top }) => $top || "auto"};
  left: ${({ $left }) => $left || "auto"};
  right: ${({ $right }) => $right || "auto"};
  bottom: ${({ $bottom }) => $bottom || "auto"};
  box-shadow: ${({ theme }) => theme.shadows.md};
  color: #fff;
`;

const IconText = styled.span`
  color: ${({ theme }) => theme.colors.white};
  font-family: ${({ theme }) => theme.typography.family.body};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
  font-size: ${({ theme }) => theme.typography.size.h5};
  text-transform: uppercase;
`;

const IconWrapper = styled.div`
  color: ${({ theme }) => theme.colors.white};
  font-size: 2.5rem;
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};

  @media (max-width: 900px) {
    align-items: center;
  }
`;

const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h2};
  color: ${({ theme }) => theme.colors.primary};
  margin: 0;
  line-height: ${({ theme }) => theme.typography.lineHeight.heading};
`;

const ContentBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const BlockTitle = styled.h3`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h5};
  color: ${({ theme }) => theme.colors.primary};
  margin: 0;
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
`;

const BlockText = styled.p`
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.body};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: ${({ theme }) => theme.typography.lineHeight.body};
  margin: 0;
`;

export default function About() {
  return (
    <AboutSection>
      <Container>
        <ImageWrapper>
          <DecorativeCircle $size="120px" $top="20%" $left="10%">
            <IconWrapper>
              <FaReact size={30} />
            </IconWrapper>
          </DecorativeCircle>

          <DecorativeCircle $size="100px" $top="5%" $right="15%">
            <IconText>php</IconText>
          </DecorativeCircle>

          <ProfileImage
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop"
            alt="Profile"
          />

          <DecorativeCircle $size="110px" $bottom="10%" $right="12%">
            <IconWrapper>
              <SiPython size={30} />
            </IconWrapper>
          </DecorativeCircle>
        </ImageWrapper>
        <ContentWrapper>
          <div>
            <SectionLabel>About Me</SectionLabel>
            <SectionTitle>Who Am I</SectionTitle>
          </div>

          <ContentBlock>
            <BlockText>
              I've created and updated websites for many different clients. I
              worked with multiple CMS including WordPress, Joomla, and Drupal,
              as well as created my own custom website management system in
              Node.js.
            </BlockText>
          </ContentBlock>
          <ContentBlock>
            <BlockTitle>I Can Develop Anything You Want</BlockTitle>
            <BlockText>
              A part of the team that has built the front-end for an
              enterprise-level web application in AngularJS. I've been a part of
              a team that has built scalable and performant user interfaces.
            </BlockText>
          </ContentBlock>

          <ContentBlock>
            <BlockTitle>I Follow Digital Trends</BlockTitle>
            <BlockText>
              I've worked with a wide range of technologies, including MS SQL
              Server and Python. One of my favorite characteristics of a great
              team is their passion for the work they do, and I strive to bring
              that same dedication and creativity to every project I build.
            </BlockText>
          </ContentBlock>
        </ContentWrapper>
      </Container>
    </AboutSection>
  );
}
