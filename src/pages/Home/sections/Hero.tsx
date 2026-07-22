import styled from "styled-components";

import Button from "../../../materials/Button";
import SecondaryButton from "../../../materials/SecondaryButton";

const HeroSection = styled.section`
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    right: -180px;
    top: 40px;
    width: 760px;
    height: 760px;
    border-radius: 50%;
    border: 55px solid rgba(19, 128, 134, 0.08);
  }

  min-height: 100vh;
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
`;
// linear-gradient(135deg, #f8fcfc 0%, #eef7f8 45%, #ffffff 100%);

const Container = styled.div`
  max-width: ${({ theme }) => theme.spacing.container};
  margin: auto;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.xxxl};
  align-items: center;
  padding: 0 clamp(${({ theme }) => theme.spacing.xl}, 9%, 150px);

  @media (max-width: 950px) {
    grid-template-columns: 1fr;
    text-align: center;
    padding-top: 120px;
  }
`;

const Left = styled.div`
  z-index: 2;
`;

const Greeting = styled.p`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h2};
  color: ${({ theme }) => theme.colors.secondary};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  line-height: 1.15;

  span {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h1};
  line-height: 1.15;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  @media (max-width: 900px) {
    font-size: 48px;
  }
`;

const Description = styled.p`
  max-width: 520px;
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: ${({ theme }) => theme.typography.lineHeight.body};
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
  @media (max-width: 950px) {
    margin: auto;
    margin-bottom: ${({ theme }) => theme.spacing.xxl};
  }
`;

const Buttons = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  @media (max-width: 950px) {
    justify-content: center;
  }
`;

// const Right = styled.div`
//   position: relative;
//   display: flex;
//   justify-content: center;
// `;

// const Circle = styled.div`
//   width: 520px;
//   height: 520px;
//   border-radius: 50%;
//   border: 24px solid rgba(19, 128, 134, 0.12);
//   position: absolute;
// `;

// const Image = styled.img`
//   position: relative;

//   width: 100%;
//   max-width: 500px;

//   z-index: 2;
// `;

const SmallCircle = styled.div`
  position: absolute;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.8);
  top: 80px;
  left: 90px;
`;

const Dot = styled.div`
  position: absolute;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accent};
  opacity: 0.25;
  left: 280px;
  bottom: 70px;
`;

export default function Hero() {
  return (
    <HeroSection>
      <SmallCircle />
      <Dot />
      <Container>
        <Left>
          <Greeting>Hello, I'm</Greeting>

          <Title>
            Full-Stack <br />
            Software Developer
          </Title>

          <Description>
            I build modern web applications using React, Spring Boot, Node.js
            and PostgreSQL. I enjoy creating scalable, responsive and
            user-friendly software.
          </Description>

          <Buttons>
            <SecondaryButton>About Me</SecondaryButton>

            <Button>Contact Me</Button>
          </Buttons>
        </Left>
        {/* 
        <Right>
          <Circle />
           <Image
            src={HeroImage}
            alt="Developer"
          />
        </Right> */}
      </Container>
    </HeroSection>
  );
}
