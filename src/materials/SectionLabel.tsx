import styled from "styled-components";

const SectionLabel = styled.span`
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  color: ${({ theme }) => theme.colors.text.secondary};
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  @media (max-width: 900px) {
    justify-content: center;
  }

  &::before {
    content: "";
    width: 30px;
    height: 2px;
    background-color: ${({ theme }) => theme.colors.primary};
  }
`;

export default SectionLabel;
