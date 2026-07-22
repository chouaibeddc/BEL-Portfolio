// src/components/CompaniesSection/CompaniesSection.tsx

import styled from "styled-components";

import SectionLabel from "../../../materials/SectionLabel";
import ImageCollage from "../../../assets/utils/ImageCollage";
import MainImage from "../../../assets/images/Main Image.png";
import Eclipse1 from "../../../assets/images/Ellipse1.png";
import Eclipse2 from "../../../assets/images/Ellipse2.png";
import Eclipse3 from "../../../assets/images/Ellipse3.png";
import type { CollageImage } from "../../../assets/utils/ImageCollage";

const Section = styled.section`
  padding: ${({ theme }) => theme.spacing.section} 0;
  background: ${({ theme }) => theme.colors.background.body};
  overflow: hidden;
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
  }
`;

const TextColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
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
  eyebrow = "Companies Worked",
  title = "Companies I Have Work With",
  description = "I've been working as web developer for the past two years & have experience in multiple frameworks. I'm passionate about creating high quality products and beautiful user interfaces, giving my users the best experience they could possibly expect.",
  mainImage = {
    src: MainImage,
    alt: "Software development team collaborating on a web development project",
  },

  topImage = {
    src: Eclipse1,
    alt: "Software engineers discussing project architecture during a planning session",
  },

  leftImage = {
    src: Eclipse2,
    alt: "Full-stack developers reviewing application code on a laptop",
  },

  bottomImage = {
    src: Eclipse3,
    alt: "Agile software development team presenting project ideas on a whiteboard",
  },
}: CompaniesSectionProps) {
  return (
    <Section>
      <Container>
        <ImageCollage
          mainImage={mainImage}
          topImage={topImage}
          leftImage={leftImage}
          bottomImage={bottomImage}
        />

        <TextColumn>
          <SectionLabel>{eyebrow}</SectionLabel>
          <Heading>{title}</Heading>
          <Description>{description}</Description>
        </TextColumn>
      </Container>
    </Section>
  );
}
