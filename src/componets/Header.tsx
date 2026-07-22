import styled, { useTheme } from "styled-components";
import Logo from "../assets/logo/Logo";
import Button from "../materials/Button";

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.background.body};

  nav {
    display: flex;
    gap: 1rem;
    a {
      text-decoration: none;
      color: ${({ theme }) => theme.colors.primary};
      font-weight: ${({ theme }) => theme.typography.weight.regular};
      font-size: ${({ theme }) => theme.typography.size.body};
      cursor: pointer;
      user-select: none;
      transition: ${({ theme }) => theme.transitions.normal};
    }

    a:hover {
      color: ${({ theme }) => theme.colors.primaryLight};
      transform: scale(1.07) translateY(-2px);
    }
  }
`;

export default function Header() {
  const theme = useTheme();
  return (
    <HeaderContainer>
      <Logo width={65} spliterColor={theme.colors.background.body} />
      <nav>
        <a href="#">Home</a>
        <a href="#">About Us</a>
        <a href="#">Services</a>
        <a href="#">Experience</a>
        <a href="#">Skills</a>
        <a href="#">Portfolio</a>
      </nav>
      <div>
        <Button>Let's Talk</Button>
      </div>
    </HeaderContainer>
  );
}
