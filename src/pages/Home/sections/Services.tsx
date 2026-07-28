import styled, { keyframes } from "styled-components";
import { FiMonitor } from "react-icons/fi";
import Button from "../../../materials/Button";
import SectionLabel from "../../../materials/SectionLabel";
import SectionTitle from "../../../materials/SectionTitle";
import { useTranslation } from "react-i18next";
import renderIcon from "../../../functions/renderIcon";

// --- Animations ---
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

interface ShapeProps {
  $size: string;
  $top?: string;
  $bottom?: string;
  $left?: string;
  $right?: string;
  $delay: string;
  $variant: "circle" | "ring" | "dot";
}

// --- Background Shapes ---
const Shape = styled.div<ShapeProps>`
  position: absolute;
  width: ${({ $size }) => $size};
  height: ${({ $size }) => $size};
  top: ${({ $top }) => $top};
  bottom: ${({ $bottom }) => $bottom};
  left: ${({ $left }) => $left};
  right: ${({ $right }) => $right};
  z-index: 0;
  pointer-events: none;
  animation: floatShape 14s ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay};

  ${({ $variant, theme }) => {
    if ($variant === "circle") {
      return `
        border-radius: 50%;
        background-color: ${theme.colors.primary};
        opacity: 0.03;
      `;
    }
    if ($variant === "ring") {
      return `
        border-radius: 50%;
        border: 2px solid ${theme.colors.primaryLight};
        background-color: transparent;
        opacity: 0.08;
      `;
    }
    if ($variant === "dot") {
      return `
        border-radius: 50%;
        background-color: ${theme.colors.accent};
        opacity: 0.15;
      `;
    }
    return "";
  }}

  @keyframes floatShape {
    0%,
    100% {
      transform: translate(0, 0);
    }
    33% {
      transform: translate(15px, -20px);
    }
    66% {
      transform: translate(-10px, 15px);
    }
  }
`;

// --- Layout ---
const ServicesSection = styled.section`
  position: relative;
  overflow: hidden;
  padding: ${({ theme }) => theme.spacing.section} 0;
  background-color: ${({ theme }) => theme.colors.background.section};
`;

const Container = styled.div`
  position: relative;
  z-index: 1;
  max-width: ${({ theme }) => theme.spacing.container};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.xl};
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.xxl};
  align-items: center;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: 992px) {
    text-align: center;
    align-items: center;
  }
`;

const Description = styled.p`
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.bodyLarge};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: ${({ theme }) => theme.typography.lineHeight.body};
  margin: 0;
  max-width: 540px;

  @media (max-width: 992px) {
    max-width: 100%;
  }
`;

const ButtonWrapper = styled.div`
  margin-top: ${({ theme }) => theme.spacing.md};
  align-self: flex-start;
  transition: transform ${({ theme }) => theme.transitions.normal};

  &:hover {
    transform: translateY(-2px);
  }

  @media (max-width: 992px) {
    align-self: center;
  }
`;

// --- Cards Grid ---
const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  /* Explicitly uniform gap for both rows and columns */
  gap: ${({ theme }) => theme.spacing.xl};

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;

// --- Card Components ---
const IconWrapper = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(19, 128, 134, 0.08);
  color: ${({ theme }) => theme.colors.primary};
  transition: all ${({ theme }) => theme.transitions.normal};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  flex-shrink: 0;
`;

const ServiceCard = styled.div<{ $delay: number }>`
  position: relative;
  display: flex;
  flex-direction: column;
  height: auto;
  margin: 0; /* Ensures no external margins interfere with the grid gap */
  padding: ${({ theme }) => theme.spacing.xl};
  background-color: ${({ theme }) => theme.colors.background.card};
  border-radius: ${({ theme }) => theme.radius.lg};
  border: ${({ theme }) => theme.borders.thin};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  transition: all ${({ theme }) => theme.transitions.normal};
  overflow: hidden;

  /* Staggered entrance animation */
  animation: ${fadeInUp} 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: ${({ $delay }) => $delay}ms;
  opacity: 0;

  /* Top accent line */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 40px;
    height: 4px;
    background-color: ${({ theme }) => theme.colors.primary};
    transition: width ${({ theme }) => theme.transitions.slow};
  }

  &:hover {
    transform: translateY(-8px);
    box-shadow: ${({ theme }) => theme.shadows.md};
    border-color: ${({ theme }) => theme.colors.primaryLight};

    ${IconWrapper} {
      background-color: ${({ theme }) => theme.colors.primary};
      color: ${({ theme }) => theme.colors.white};
      transform: scale(1.1) rotate(-5deg);
    }

    &::before {
      width: 100%;
    }
  }
`;

const CardTitle = styled.h3`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h5};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0 0 ${({ theme }) => theme.spacing.sm} 0;
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
  transition: color ${({ theme }) => theme.transitions.normal};

  ${ServiceCard}:hover & {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const CardDescription = styled.p`
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.body};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: ${({ theme }) => theme.typography.lineHeight.body};
  margin: 0;
  flex: 1;
`;

// --- Component ---
const SERVICES_ICONS_SIZE = 28;

interface Service {
  icon: string;
  title: string;
  description: string;
}

type ServicesArray = Array<Service>;

export default function Services() {
  const { t } = useTranslation();
  <FiMonitor size={SERVICES_ICONS_SIZE} />;
  const services: ServicesArray = t("Services", {
    returnObjects: true,
  }) as ServicesArray;

  return (
    <ServicesSection>
      {/* Subtle Floating Background Shapes */}
      <Shape
        $variant="ring"
        $size="300px"
        $top="-50px"
        $right="-50px"
        $delay="0s"
      />
      <Shape
        $variant="circle"
        $size="200px"
        $bottom="10%"
        $left="-60px"
        $delay="2s"
      />
      <Shape $variant="dot" $size="12px" $top="30%" $right="15%" $delay="1s" />
      <Shape
        $variant="dot"
        $size="8px"
        $bottom="25%"
        $right="30%"
        $delay="3s"
      />
      <Shape $variant="ring" $size="120px" $top="60%" $left="10%" $delay="4s" />

      <Container>
        <ContentWrapper>
          <SectionLabel>{t("Services Section Label")}</SectionLabel>
          <SectionTitle>{t("Services Section Title")}</SectionTitle>
          <Description>{t("Services Description")}</Description>

          <ButtonWrapper>
            <Button>{t("Services Learn More")}</Button>
          </ButtonWrapper>
        </ContentWrapper>

        <CardsGrid>
          {services.map((service: Service, index: number) => (
            <ServiceCard key={index} $delay={index * 100}>
              <IconWrapper>
                {renderIcon(service.icon, SERVICES_ICONS_SIZE)}
              </IconWrapper>
              <CardTitle>{service.title}</CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </ServiceCard>
          ))}
        </CardsGrid>
      </Container>
    </ServicesSection>
  );
}
