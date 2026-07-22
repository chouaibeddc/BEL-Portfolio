// src/components/ContactForm/ContactIllustration.tsx

import styled from "styled-components";
import { FiMessageCircle, FiMail, FiPhoneCall } from "react-icons/fi";

const Wrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 380px;
`;

const Blob = styled.div`
  width: 320px;
  height: 320px;
  border-radius: ${({ theme }) => theme.radius.circle};
  background: ${({ theme }) => theme.colors.background.footer};
`;

const CenterIcon = styled.div`
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;

  width: 180px;
  height: 180px;
  border-radius: ${({ theme }) => theme.radius.circle};

  background: ${({ theme }) => theme.colors.primary};
  box-shadow: ${({ theme }) => theme.shadows.md};

  color: ${({ theme }) => theme.colors.text.inverse};
  font-size: 46px;
`;

const FloatingBadge = styled.div<{
  $top?: string;
  $bottom?: string;
  $left?: string;
  $right?: string;
}>`
  position: absolute;
  top: ${({ $top }) => $top};
  bottom: ${({ $bottom }) => $bottom};
  left: ${({ $left }) => $left};
  right: ${({ $right }) => $right};

  display: flex;
  align-items: center;
  justify-content: center;

  width: 56px;
  height: 56px;
  border-radius: ${({ theme }) => theme.radius.circle};

  background: ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.sm};

  color: ${({ theme }) => theme.colors.primary};
  font-size: 22px;
`;

const ICONS_SIZE = 42;
export default function ContactIllustration() {
  return (
    <Wrapper>
      <Blob />
      <CenterIcon>
        <FiMessageCircle size={ICONS_SIZE} />
      </CenterIcon>
      <FloatingBadge $top="12%" $right="14%">
        <FiMail size={ICONS_SIZE} />
      </FloatingBadge>
      <FloatingBadge $bottom="14%" $left="16%">
        <FiPhoneCall size={ICONS_SIZE} />
      </FloatingBadge>
    </Wrapper>
  );
}
