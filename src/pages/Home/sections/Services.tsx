import styled from "styled-components";
import { FiMonitor, FiCode, FiTrendingUp, FiShield } from "react-icons/fi";
import Button from "../../../materials/Button";
import SectionLabel from "../../../materials/SectionLabel";

const ServicesSection = styled.section`
  padding: ${({ theme }) => theme.spacing.section} 0;
  background-color: ${({ theme }) => theme.colors.background.section};
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.spacing.container};
  margin: 0 auto;
  padding: 0 clamp(${({ theme }) => theme.spacing.xl}, 9%, 150px);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.xxl};
  align-items: center;
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h2};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0;
  line-height: ${({ theme }) => theme.typography.lineHeight.heading};
`;

const Description = styled.p`
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.body};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: ${({ theme }) => theme.typography.lineHeight.body};
  margin: 0;
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const ServiceCard = styled.div`
  background-color: ${({ theme }) => theme.colors.background.card};
  padding: ${({ theme }) => theme.spacing.xl};
  border-radius: ${({ theme }) => theme.radius.md};
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: ${({ theme }) => theme.spacing.md};
  transition: ${({ theme }) => `
    transform ${theme.transitions.normal},
    box-shadow ${theme.transitions.normal}
  `};
  box-shadow: ${({ theme }) => theme.shadows.sm};

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.md};
  }
`;

const IconWrapper = styled.div`
  width: 60px;
  height: 60px;
  background-color: ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.radius.md};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.white};
  font-size: 1.75rem;
`;

const CardTitle = styled.h3`
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.h5};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0;
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
`;

const SERVICES_ICONS_SIZE = 28;
export default function Services() {
  return (
    <ServicesSection>
      <Container>
        <ContentWrapper>
          <SectionLabel>Services</SectionLabel>
          <SectionTitle>What I Provide</SectionTitle>
          <Description>
            I offer high-quality services to help your business grow. From web
            design to development, SEO, and security, I've got you covered with
            modern solutions tailored to your needs.
          </Description>
          <div>
            <Button>Learn More</Button>
          </div>
        </ContentWrapper>

        <CardsGrid>
          <ServiceCard>
            <IconWrapper>
              <FiMonitor size={SERVICES_ICONS_SIZE} />
            </IconWrapper>
            <CardTitle>Web Design</CardTitle>
          </ServiceCard>

          <ServiceCard>
            <IconWrapper>
              <FiCode size={SERVICES_ICONS_SIZE} />
            </IconWrapper>
            <CardTitle>Web Development</CardTitle>
          </ServiceCard>

          <ServiceCard>
            <IconWrapper>
              <FiTrendingUp size={SERVICES_ICONS_SIZE} />
            </IconWrapper>
            <CardTitle>SEO Specialist</CardTitle>
          </ServiceCard>

          <ServiceCard>
            <IconWrapper>
              <FiShield size={SERVICES_ICONS_SIZE} />
            </IconWrapper>
            <CardTitle>Security Expert</CardTitle>
          </ServiceCard>
        </CardsGrid>
      </Container>
    </ServicesSection>
  );
}
