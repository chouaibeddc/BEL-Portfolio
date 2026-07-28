// src/components/CompaniesSection/CompaniesSection.tsx

import styled, { css } from "styled-components";

import SectionLabel from "../../../materials/SectionLabel";
import ImageCollage from "../../../assets/utils/ImageCollage";
import MainImage from "../../../assets/images/Main Image.png";
import Ellipse1 from "../../../assets/images/Ellipse1.jpg";
import Ellipse2 from "../../../assets/images/Ellipse2.jpg";
import Ellipse3 from "../../../assets/images/Ellipse3.jpg";
import type { CollageImage } from "../../../assets/utils/ImageCollage";
import { useInView } from "../../../hooks/useInView";
import { useTranslation } from "react-i18next";

const reducedMotion = css`
  @media (prefers-reduced-motion: reduce) {
    transition: none !important;
  }
`;

const Section = styled.section`
  padding: ${({ theme }) => theme.spacing.section} 0;
  background: ${({ theme }) => theme.colors.background.body};
  overflow: hidden;

  @media (max-width: 900px) {
    padding: ${({ theme }) => theme.spacing.xxl} 0;
  }
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.spacing.container};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.xl};

  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xxl};

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: ${({ theme }) => theme.spacing.xl};
  }

  @media (max-width: 480px) {
    padding: 0 ${({ theme }) => theme.spacing.md};
  }
`;

const TextColumn = styled.div<{ $visible: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};

  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translateY(${({ $visible }) => ($visible ? "0" : "24px")});
  transition:
    opacity ${({ theme }) => theme.transitions.slow},
    transform ${({ theme }) => theme.transitions.slow};
  transition-delay: 0.15s;

  ${reducedMotion}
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
  max-width: 46ch;
  margin: ${({ theme }) => theme.spacing.xs} 0 0;

  @media (max-width: 900px) {
    max-width: none;
    margin-inline: auto;
  }
`;

interface CompaniesSectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  mainImage?: CollageImage;
  topImage?: CollageImage;
  leftImage?: CollageImage;
  bottomImage?: CollageImage;
}

export default function CompaniesSection({
  mainImage = {
    src: MainImage,
    alt: "Software development team collaborating on a web development project",
  },

  topImage = {
    src: Ellipse2,
    alt: "People collaborating around a laptop and tablet during a business meeting",
  },

  leftImage = {
    src: Ellipse3,
    alt: "Presenter explaining a project strategy on a whiteboard during a team meeting",
  },

  bottomImage = {
    src: Ellipse1,
    alt: "Professional attending a remote video conference on a laptop",
  },
}: CompaniesSectionProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);

  const { t } = useTranslation();
  return (
    <Section>
      <Container ref={ref}>
        <ImageCollage
          mainImage={mainImage}
          topImage={topImage}
          leftImage={leftImage}
          bottomImage={bottomImage}
          visible={inView}
        />

        <TextColumn $visible={inView}>
          <SectionLabel>{t("Companies Section Label")}</SectionLabel>
          <Heading>{t("Companies Heading")}</Heading>
          <Description>{t("Companies Description")}</Description>
        </TextColumn>
      </Container>
    </Section>
  );
}
