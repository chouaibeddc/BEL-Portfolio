import { useTranslation } from "react-i18next";
import styled, { keyframes } from "styled-components";

// --- Animations ---
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(15px, -20px) scale(1.03);
  }
  66% {
    transform: translate(-10px, 15px) scale(0.97);
  }
`;

// --- Styled Components ---

const StatsSection = styled.section`
  position: relative;
  padding: ${({ theme }) => theme.spacing.xxxl} 0;
  background-color: ${({ theme }) => theme.colors.background.section};
  overflow: hidden;
`;

const BackgroundShapes = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
`;

interface FloatingShapeProps {
  $size: string;
  $top?: string;
  $bottom?: string;
  $left?: string;
  $right?: string;
  $delay: string;
  $variant: "circle" | "ring" | "square";
}

const FloatingShape = styled.div<FloatingShapeProps>`
  position: absolute;
  width: ${({ $size }) => $size};
  height: ${({ $size }) => $size};
  top: ${({ $top }) => $top};
  bottom: ${({ $bottom }) => $bottom};
  left: ${({ $left }) => $left};
  right: ${({ $right }) => $right};
  animation: ${float} 14s ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay};
  z-index: 0;

  ${({ $variant, theme }) => {
    if ($variant === "circle") {
      return `
        border-radius: 50%;
        background-color: ${theme.colors.primaryLight};
        opacity: 0.15;
      `;
    }
    if ($variant === "ring") {
      return `
        border-radius: 50%;
        border: 3px solid ${theme.colors.accent};
        background-color: transparent;
        opacity: 0.25;
      `;
    }
    if ($variant === "square") {
      return `
        border-radius: ${theme.radius.lg};
        background-color: ${theme.colors.primary};
        opacity: 0.1;
        transform: rotate(45deg);
      `;
    }
    return "";
  }}
`;

const Container = styled.div`
  position: relative;
  z-index: 1;
  max-width: ${({ theme }) => theme.spacing.container};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.xl};
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.md};
  }
`;

// Note: $delay is a transient prop (won't be passed to the DOM)
const StatCard = styled.div<{ $delay: number }>`
  position: relative;
  background-color: ${({ theme }) => theme.colors.background.card};
  padding: ${({ theme }) => `${theme.spacing.xxl} ${theme.spacing.lg}`};
  border-radius: ${({ theme }) => theme.radius.lg};
  text-align: center;
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  transition: all ${({ theme }) => theme.transitions.normal};
  overflow: hidden;

  /* Staggered entrance animation */
  animation: ${fadeInUp} 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: ${({ $delay }) => $delay}ms;
  opacity: 0;

  /* Top solid accent line (replaced gradient) */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background-color: ${({ theme }) => theme.colors.primary};
    transform: scaleX(0);
    transform-origin: left;
    transition: transform ${({ theme }) => theme.transitions.normal};
  }

  /* Subtle decorative circle shape inside card */
  &::after {
    content: "";
    position: absolute;
    bottom: -30px;
    right: -30px;
    width: 100px;
    height: 100px;
    background-color: ${({ theme }) => theme.colors.background.section};
    border-radius: 50%;
    opacity: 0.6;
    transition: all ${({ theme }) => theme.transitions.slow};
  }

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(19, 128, 134, 0.12);
    border-color: ${({ theme }) => theme.colors.primaryLight};

    &::before {
      transform: scaleX(1);
    }

    &::after {
      transform: scale(1.8);
      background-color: ${({ theme }) => theme.colors.primary};
      opacity: 0.08;
    }
  }
`;

const StatNumber = styled.div`
  position: relative;
  z-index: 1;
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h2};
  color: ${({ theme }) => theme.colors.text.primary};
  font-weight: ${({ theme }) => theme.typography.weight.bold};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  line-height: ${({ theme }) => theme.typography.lineHeight.heading};
  transition:
    color ${({ theme }) => theme.transitions.normal},
    transform ${({ theme }) => theme.transitions.normal};

  ${StatCard}:hover & {
    color: ${({ theme }) => theme.colors.primary};
    transform: scale(1.05);
  }
`;

const StatLabel = styled.div`
  position: relative;
  z-index: 1;
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  color: ${({ theme }) => theme.colors.text.secondary};
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
  transition: color ${({ theme }) => theme.transitions.normal};

  ${StatCard}:hover & {
    color: ${({ theme }) => theme.colors.primaryDark};
  }

  /* Decorative animated underline (solid color, no gradient) */
  &::after {
    content: "";
    display: block;
    width: 30px;
    height: 3px;
    background-color: ${({ theme }) => theme.colors.primary};
    margin: ${({ theme }) => theme.spacing.sm} auto 0;
    border-radius: ${({ theme }) => theme.radius.round};
    transition: width ${({ theme }) => theme.transitions.normal};
  }

  ${StatCard}:hover &::after {
    width: 60px;
  }
`;

// --- Component ---

export default function Stats() {
  const stats = [
    { number: "04+", labelKey: "Stats Years Experience" },
    { number: "150+", labelKey: "Stats Projects Done" },
    { number: "75+", labelKey: "Stats Happy Clients" },
    { number: "22+", labelKey: "Stats Get Awards" },
  ];
  const { t } = useTranslation();

  return (
    <StatsSection>
      {/* Floating Background Shapes */}
      <BackgroundShapes>
        {/* <FloatingShape
          $variant="circle"
          $size="400px"
          $top="-100px"
          $left="-100px"
          $delay="0s"
        /> */}
        <FloatingShape
          $variant="ring"
          $size="250px"
          $bottom="10%"
          $right="5%"
          $delay="2s"
        />
        <FloatingShape
          $variant="square"
          $size="120px"
          $top="20%"
          $right="15%"
          $delay="4s"
        />
        <FloatingShape
          $variant="circle"
          $size="80px"
          $bottom="-40px"
          $left="20%"
          $delay="1s"
        />
        <FloatingShape
          $variant="ring"
          $size="150px"
          $top="15%"
          $left="10%"
          $delay="3s"
        />
      </BackgroundShapes>

      <Container>
        <StatsGrid>
          {stats.map((stat, index) => (
            <StatCard key={index} $delay={index * 100}>
              <StatNumber>{stat.number}</StatNumber>
              <StatLabel>{t(stat.labelKey)}</StatLabel>
            </StatCard>
          ))}
        </StatsGrid>
      </Container>
    </StatsSection>
  );
}
