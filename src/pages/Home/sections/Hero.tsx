import styled, { keyframes } from "styled-components";
import Button from "../../../materials/Button";
import SecondaryButton from "../../../materials/SecondaryButton";
import { FaReact } from "react-icons/fa";
import { BiRocket } from "react-icons/bi";
import { BsLaptop } from "react-icons/bs";
import { useTranslation } from "react-i18next";

// --- Animations ---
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
  50% { transform: translateY(-15px); }
`;

const pulseGlow = keyframes`
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.05); }
`;

// --- Styled Components ---
const HeroSection = styled.section`
  position: relative;
  overflow-x: hidden; /* Prevents horizontal scroll from absolute shapes */
  min-height: 100vh;
  min-height: 100dvh; /* Modern mobile viewport height */
  display: flex;
  align-items: center;

  background:
    radial-gradient(
      circle at top left,
      rgba(19, 128, 134, 0.1),
      transparent 32%
    ),
    radial-gradient(
      circle at 82% 28%,
      rgba(19, 128, 134, 0.08),
      transparent 34%
    ),
    radial-gradient(
      circle at 85% 88%,
      rgba(77, 182, 172, 0.12),
      transparent 28%
    ),
    linear-gradient(135deg, #f8fcfc 0%, #eef7f8 45%, #ffffff 100%);

  &::before {
    content: "";
    position: absolute;
    right: -100px;
    top: -100px;
    width: 600px;
    height: 600px;
    border-radius: 50%;
    border: 40px solid rgba(19, 128, 134, 0.05);
    animation: ${float} 8s ease-in-out infinite;
    z-index: 0;
    pointer-events: none;
  }
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.spacing.container || "1200px"};
  margin: auto;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.xxxl || "4rem"};
  align-items: center;
  padding: 0 clamp(24px, 5vw, 150px);
  position: relative;
  z-index: 1;

  @media (max-width: 950px) {
    grid-template-columns: 1fr;
    text-align: center;
    padding-top: 100px;
    padding-bottom: 60px;
    gap: ${({ theme }) => theme.spacing.xl || "3rem"};
  }
`;

const Left = styled.div`
  display: flex;
  flex-direction: column;
  z-index: 2;
`;

const Greeting = styled.p`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h2 || "1.25rem"};
  color: ${({ theme }) => theme.colors.secondary};
  margin-bottom: ${({ theme }) => theme.spacing.sm || "0.5rem"};
  line-height: 1.15;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: capitalize;

  span {
    color: ${({ theme }) => theme.colors.primary};
  }

  animation: ${fadeInUp} 0.6s ease-out forwards;
  opacity: 0;
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: clamp(40px, 6vw, 64px); /* Fluid typography */
  line-height: 1.1;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.lg || "1.5rem"};
  font-weight: 800;

  animation: ${fadeInUp} 0.6s ease-out 0.1s forwards;
  opacity: 0;
`;

const Description = styled.p`
  max-width: 520px;
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: ${({ theme }) => theme.typography.lineHeight.body || "1.6"};
  margin-bottom: ${({ theme }) => theme.spacing.xxl || "2.5rem"};
  font-size: 1.125rem;

  animation: ${fadeInUp} 0.6s ease-out 0.2s forwards;
  opacity: 0;

  @media (max-width: 950px) {
    margin-left: auto;
    margin-right: auto;
    max-width: 600px;
  }
`;

const Buttons = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md || "1rem"};
  animation: ${fadeInUp} 0.6s ease-out 0.3s forwards;
  opacity: 0;

  @media (max-width: 950px) {
    justify-content: center;
    flex-wrap: wrap;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    width: 100%;
    max-width: 320px;
    margin: 0 auto;
  }
`;

// --- Right Side Visual (Abstract & Modern) ---
const Right = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  animation: ${fadeInUp} 0.8s ease-out 0.4s forwards;
  opacity: 0;

  @media (max-width: 950px) {
    margin-top: ${({ theme }) => theme.spacing.xl || "2rem"};
  }
`;

const VisualContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 450px;
  aspect-ratio: 1 / 1;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const GlowBlob = styled.div`
  position: absolute;
  width: 80%;
  height: 80%;
  background: radial-gradient(
    circle,
    rgba(19, 128, 134, 0.25) 0%,
    transparent 70%
  );
  filter: blur(40px);
  animation: ${pulseGlow} 6s ease-in-out infinite;
  z-index: 1;
`;

const GlassCard = styled.div`
  position: relative;
  z-index: 2;
  width: 85%;
  height: 85%;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow: 0 20px 40px rgba(19, 128, 134, 0.1);
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  animation: ${float} 6s ease-in-out infinite;

  /* Subtle grid pattern background */
  background-image:
    linear-gradient(rgba(19, 128, 134, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(19, 128, 134, 0.05) 1px, transparent 1px);
  background-size: 40px 40px;
`;

const FloatingBadge = styled.div`
  position: absolute;
  background: white;
  padding: 12px 20px;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(19, 128, 134, 0.15);
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: 0.9rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.primary};
  display: flex;
  align-items: center;
  gap: 8px;
  z-index: 3;
  white-space: nowrap;

  &.top-right {
    top: 5%;
    right: -10px;
    animation: ${float} 5s ease-in-out infinite 1s;
  }

  &.bottom-left {
    bottom: 10%;
    left: -20px;
    animation: ${float} 5s ease-in-out infinite 0.5s;
  }
`;

// --- Decorative Background Shapes ---
const SmallCircle = styled.div`
  position: absolute;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.8);
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(4px);
  top: 15%;
  left: 10%;
  animation: ${float} 7s ease-in-out infinite;
  z-index: 0;
  pointer-events: none;

  @media (max-width: 950px) {
    top: 10%;
    left: 5%;
    width: 30px;
    height: 30px;
  }
`;

const Dot = styled.div`
  position: absolute;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accent || "#4db6ac"};
  opacity: 0.4;
  left: 20%;
  bottom: 20%;
  animation: ${pulseGlow} 4s ease-in-out infinite;
  z-index: 0;
  pointer-events: none;

  @media (max-width: 950px) {
    left: 10%;
    bottom: 15%;
    width: 16px;
    height: 16px;
  }
`;

// --- Main Component ---
export default function Hero() {
  const { t } = useTranslation();
  return (
    <HeroSection>
      <SmallCircle aria-hidden="true" />
      <Dot aria-hidden="true" />

      <Container>
        <Left>
          <Greeting>
            {t("Hero Greeting")} <br /> {t("Global My Full Name")}
          </Greeting>

          <Title>{t("Global Title")}</Title>

          <Description>{t("Hero Description")}</Description>

          <Buttons>
            <SecondaryButton>{t("Hero Button About Me")}</SecondaryButton>
            <Button>{t("Hero Button Contact Me")}</Button>
          </Buttons>
        </Left>

        <Right>
          <VisualContainer>
            <GlowBlob aria-hidden="true" />
            <GlassCard>
              {/* 
                Optional: Replace the content below with your actual image:
                <img src={HeroImage} alt="Developer workspace" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '24px' }} />
              */}
              <div style={{ textAlign: "center", padding: "20px" }}>
                <div
                  style={{
                    fontSize: "48px",
                    marginBottom: "10px",
                    color: "rgba(19, 128, 134, 0.8)",
                  }}
                >
                  <BsLaptop size={80} />
                </div>
                <div
                  style={{
                    fontFamily: "monospace",
                    color: "rgba(19, 128, 134, 0.6)",
                    fontSize: "14px",
                  }}
                >
                  {"<Code />"}
                  <br />
                  {"<Design />"}
                </div>
              </div>
            </GlassCard>

            {/* Floating decorative badges */}
            <FloatingBadge className="top-right">
              <FaReact /> React & Node
            </FloatingBadge>
            <FloatingBadge className="bottom-left">
              <BiRocket /> Scalable Apps
            </FloatingBadge>
          </VisualContainer>
        </Right>
      </Container>
    </HeroSection>
  );
}
