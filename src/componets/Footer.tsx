import styled, { useTheme } from "styled-components";
import Logo from "../assets/logo/Logo";

import { BiPhone, BiEnvelope, BiMap } from "react-icons/bi";

import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

import { IoSend } from "react-icons/io5";

const FooterContainer = styled.footer`
  background: ${({ theme }) => theme.colors.background.footer};
`;

const FooterContent = styled.div`
  max-width: ${({ theme }) => theme.spacing.container};
  margin: auto;

  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing.xxxl};

  padding: ${({ theme }) => `${theme.spacing.xxxl} ${theme.spacing.xl}`};

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.xxl};
  }
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
`;

const Description = styled.p`
  margin-top: ${({ theme }) => theme.spacing.lg};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: ${({ theme }) => theme.typography.lineHeight.body};
  max-width: 340px;
`;

const FooterTitle = styled.h4`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h5};
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const Contact = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.text.secondary};

  span {
    width: 38px;
    height: 38px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.white};
    color: ${({ theme }) => theme.colors.primary};
    box-shadow: ${({ theme }) => theme.shadows.xs};
    font-size: 18px;
  }
`;

const Newsletter = styled.form`
  display: flex;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radius.sm};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const Input = styled.input`
  flex: 1;
  padding: 15px;
  border: none;
  outline: none;
  background: ${({ theme }) => theme.colors.white};
  font-size: ${({ theme }) => theme.typography.size.body};
`;

const Button = styled.button`
  width: 62px;
  border: none;
  cursor: pointer;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 20px;
  transition: ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
  }
`;

const Socials = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const SocialButton = styled.a`
  width: 38px;
  height: 38px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: ${({ theme }) => theme.transitions.fast};
  box-shadow: ${({ theme }) => theme.shadows.xs};

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
  }
`;

const FooterBottom = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  font-weight: ${({ theme }) => theme.typography.weight.light};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
`;

export default function Footer() {
  const theme = useTheme();
  return (
    <FooterContainer>
      <FooterContent>
        <Column>
          <Logo spliterColor={theme.colors.background.footer} />
          <Description>
            I've been working as web developer for the past two years, and have
            experience in multiple frameworks.
          </Description>
        </Column>
        <Column>
          <FooterTitle>Contact Details</FooterTitle>

          <Contact>
            <span>
              <BiPhone />
            </span>
            +212 600 112 233
          </Contact>

          <Contact>
            <span>
              <BiEnvelope />
            </span>
            bouchaib@example.com
          </Contact>

          <Contact>
            <span>
              <BiMap />
            </span>
            Meknes, Morocco
          </Contact>
        </Column>

        <Column>
          <FooterTitle>Newsletter</FooterTitle>

          <Newsletter>
            <Input placeholder="Enter your email..." type="email" />

            <Button>
              <IoSend />
            </Button>
          </Newsletter>

          <Socials>
            <SocialButton href="#">
              <FaFacebookF />
            </SocialButton>

            <SocialButton href="#">
              <FaTwitter />
            </SocialButton>

            <SocialButton href="#">
              <FaLinkedinIn />
            </SocialButton>

            <SocialButton href="#">
              <FaInstagram />
            </SocialButton>
          </Socials>
        </Column>
      </FooterContent>

      <FooterBottom>
        © 2026 - 2027 Bouchaib EL KHYATI. All Rights Reserved.
      </FooterBottom>
    </FooterContainer>
  );
}
