import { useEffect, useState } from "react";
import styled, { css, useTheme } from "styled-components";
import Logo from "../assets/logo/Logo";
import Button from "../materials/Button";
import LanguageSwitcher from "../materials/LanguageSwitcher";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Portfolio", href: "#portfolio" },
];

/* Respect people who've asked their OS to reduce motion */
const reducedMotion = css`
  @media (prefers-reduced-motion: reduce) {
    transition: none !important;
    animation: none !important;
  }
`;

/* ---------- icons ---------- */

const CloseIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6 6l12 12M18 6L6 18"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

// const MessageIcon = () => (
//   <svg
//     width="18"
//     height="18"
//     viewBox="0 0 24 24"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//   >
//     <path
//       d="M4 5.5h16v11H9.5L5 20v-3.5H4v-11Z"
//       stroke="currentColor"
//       strokeWidth="1.8"
//       strokeLinejoin="round"
//     />
//   </svg>
// );

/* ---------- desktop header ---------- */

const HeaderWrapper = styled.header<{ $scrolled: boolean }>`
  position: sticky;
  top: 0;
  z-index: 1000;
  width: 100%;
  transition: ${({ theme }) => theme.transitions.normal};
  background: ${({ theme, $scrolled }) =>
    $scrolled
      ? `${theme.colors.background.body}E6`
      : theme.colors.background.body};
  backdrop-filter: ${({ $scrolled }) =>
    $scrolled ? "saturate(180%) blur(14px)" : "none"};
  box-shadow: ${({ theme, $scrolled }) =>
    $scrolled ? theme.shadows.sm : "none"};
  border-bottom: 1px solid
    ${({ theme, $scrolled }) =>
      $scrolled ? theme.colors.border.light : "transparent"};
  ${reducedMotion}
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.spacing.container};
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.lg};
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.xl}`};

  @media (max-width: 768px) {
    padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
  }
`;

const LogoLink = styled.a`
  display: flex;
  align-items: center;
  flex-shrink: 0;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 4px;
    border-radius: ${({ theme }) => theme.radius.xs};
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xl};

  @media (max-width: 900px) {
    display: none;
  }
`;

const NavLink = styled.a`
  position: relative;
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.family.body};
  font-weight: ${({ theme }) => theme.typography.weight.medium};
  font-size: ${({ theme }) => theme.typography.size.body};
  text-decoration: none;
  cursor: pointer;
  user-select: none;
  padding-bottom: 6px;
  transition: ${({ theme }) => theme.transitions.fast};

  &::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 2px;
    border-radius: ${({ theme }) => theme.radius.round};
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.colors.primary},
      ${({ theme }) => theme.colors.accent}
    );
    transform: scaleX(0);
    transform-origin: right;
    transition: ${({ theme }) => theme.transitions.normal};
  }

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }

  &:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 4px;
    border-radius: ${({ theme }) => theme.radius.xs};
  }

  ${reducedMotion}
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};

  @media (max-width: 900px) {
    display: none;
  }
`;

/* ---------- hamburger trigger ---------- */

const MenuButton = styled.button<{ $open: boolean }>`
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 42px;
  height: 42px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 1100;

  @media (max-width: 900px) {
    display: flex;
  }

  span {
    display: block;
    width: 22px;
    height: 2px;
    border-radius: ${({ theme }) => theme.radius.round};
    background: ${({ theme }) => theme.colors.text.primary};
    transition: ${({ theme }) => theme.transitions.normal};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 4px;
    border-radius: ${({ theme }) => theme.radius.sm};
  }

  ${({ $open }) =>
    $open &&
    css`
      span:nth-child(1) {
        transform: translateY(7px) rotate(45deg);
      }
      span:nth-child(2) {
        opacity: 0;
      }
      span:nth-child(3) {
        transform: translateY(-7px) rotate(-45deg);
      }
    `}

  ${reducedMotion}
`;

/* ---------- mobile drawer ---------- */

const Overlay = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  background: ${({ theme }) => theme.colors.background.overlay};
  backdrop-filter: blur(3px);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  visibility: ${({ $open }) => ($open ? "visible" : "hidden")};
  transition: ${({ theme }) => theme.transitions.normal};
  z-index: 1050;
  ${reducedMotion}
`;

const MobilePanel = styled.aside<{ $open: boolean }>`
  position: fixed;
  top: 0;
  right: 0;
  height: 100dvh;
  width: min(380px, 88vw);
  display: flex;
  flex-direction: column;
  background: linear-gradient(
    165deg,
    ${({ theme }) => theme.colors.background.body} 0%,
    ${({ theme }) => theme.colors.background.section} 100%
  );
  border-radius: ${({ theme }) => `${theme.radius.lg} 0 0 ${theme.radius.lg}`};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  overflow: hidden;
  transform: translateX(${({ $open }) => ($open ? "0" : "100%")});
  transition: transform ${({ theme }) => theme.transitions.slow};
  z-index: 1100;

  @media (max-width: 480px) {
    width: 100vw;
    border-radius: 0;
  }

  ${reducedMotion}
`;

/* soft decorative glow, purely atmospheric */
const PanelGlow = styled.div`
  position: absolute;
  top: -80px;
  right: -80px;
  width: 220px;
  height: 220px;
  border-radius: ${({ theme }) => theme.radius.circle};
  background: radial-gradient(
    circle,
    ${({ theme }) => theme.colors.accent}33 0%,
    transparent 70%
  );
  pointer-events: none;
`;

const PanelInner = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: ${({ theme }) => `${theme.spacing.lg} ${theme.spacing.xl}`};
  overflow-y: auto;
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: ${({ theme }) => theme.spacing.lg};
  border-bottom: ${({ theme }) => theme.borders.thin};
`;

const PanelCloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: ${({ theme }) => theme.radius.circle};
  border: ${({ theme }) => theme.borders.thin};
  background: ${({ theme }) => theme.colors.background.card};
  color: ${({ theme }) => theme.colors.text.primary};
  cursor: pointer;
  transition: ${({ theme }) => theme.transitions.fast};

  &:hover,
  &:focus-visible {
    color: ${({ theme }) => theme.colors.white};
    background: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
    outline: none;
  }

  ${reducedMotion}
`;

const MenuEyebrow = styled.p`
  margin: ${({ theme }) => `${theme.spacing.lg} 0 ${theme.spacing.sm}`};
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.caption};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.text.light};
`;

const MobileNav = styled.nav`
  display: flex;
  flex-direction: column;
`;

const MobileNavLink = styled.a<{ $open: boolean; $index: number }>`
  position: relative;
  display: flex;
  align-items: center;
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h5};
  font-weight: ${({ theme }) => theme.typography.weight.regular};
  text-decoration: none;
  padding: ${({ theme }) =>
    `${theme.spacing.sm} 0 ${theme.spacing.sm} ${theme.spacing.md}`};
  border-bottom: ${({ theme }) => theme.borders.thin};
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  transform: translateX(${({ $open }) => ($open ? "0" : "20px")});
  transition:
    opacity ${({ theme }) => theme.transitions.normal},
    transform ${({ theme }) => theme.transitions.normal},
    color ${({ theme }) => theme.transitions.fast};
  transition-delay: ${({ $open, $index }) =>
    $open ? `${0.05 * $index + 0.08}s` : "0s"};

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 50%;
    width: 3px;
    height: 0;
    background: ${({ theme }) => theme.colors.primary};
    border-radius: ${({ theme }) => theme.radius.round};
    transform: translateY(-50%);
    transition: height ${({ theme }) => theme.transitions.fast};
  }

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }

  &:hover::before {
    height: 60%;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: -2px;
    border-radius: ${({ theme }) => theme.radius.xs};
  }

  ${reducedMotion}
`;

const MobileFooter = styled.div`
  margin-top: auto;
  padding-top: ${({ theme }) => theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

/* Bespoke CTA for the drawer — deliberately not the flat utility Button */
// const MobileCTAButton = styled.button`
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: ${({ theme }) => theme.spacing.xs};
//   width: 100%;
//   padding: ${({ theme }) => theme.spacing.sm};
//   border: none;
//   border-radius: ${({ theme }) => theme.radius.round};
//   background: linear-gradient(
//     120deg,
//     ${({ theme }) => theme.colors.primary},
//     ${({ theme }) => theme.colors.primaryDark}
//   );
//   color: ${({ theme }) => theme.colors.text.inverse};
//   font-family: ${({ theme }) => theme.typography.family.body};
//   font-size: ${({ theme }) => theme.typography.size.body};
//   font-weight: ${({ theme }) => theme.typography.weight.semiBold};
//   cursor: pointer;
//   box-shadow: ${({ theme }) => `0 12px 24px -8px ${theme.colors.primary}80`};
//   transition: ${({ theme }) => theme.transitions.fast};

//   svg {
//     transition: ${({ theme }) => theme.transitions.fast};
//   }

//   &:hover {
//     transform: translateY(-1px);
//     box-shadow: ${({ theme }) => `0 16px 28px -8px ${theme.colors.primary}99`};
//   }

//   &:hover svg {
//     transform: translateX(3px);
//   }

//   &:active {
//     transform: translateY(0);
//   }

//   &:focus-visible {
//     outline: 3px solid ${({ theme }) => theme.colors.accent};
//     outline-offset: 3px;
//   }

//   ${reducedMotion}
// `;

export default function Header() {
  const theme = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll while the drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close the drawer if the viewport grows back to desktop size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <HeaderWrapper $scrolled={scrolled}>
      <Container>
        <LogoLink href="#home" aria-label="Go to homepage">
          <Logo width={56} spliterColor={theme.colors.background.body} />
        </LogoLink>

        <Nav aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </Nav>

        <Actions>
          <LanguageSwitcher />
          <Button>Let's Talk</Button>
        </Actions>

        <MenuButton
          type="button"
          $open={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </MenuButton>
      </Container>

      <Overlay
        $open={menuOpen}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <MobilePanel
        id="mobile-nav-panel"
        $open={menuOpen}
        aria-hidden={!menuOpen}
      >
        <PanelGlow />
        <PanelInner>
          <PanelHeader>
            <Logo width={44} spliterColor={theme.colors.background.body} />
            <PanelCloseButton
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <CloseIcon />
            </PanelCloseButton>
          </PanelHeader>

          <MenuEyebrow>Menu</MenuEyebrow>
          <MobileNav aria-label="Mobile">
            {NAV_LINKS.map((link, index) => (
              <MobileNavLink
                key={link.href}
                href={link.href}
                $open={menuOpen}
                $index={index}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
              >
                {link.label}
              </MobileNavLink>
            ))}
          </MobileNav>

          <MobileFooter>
            <LanguageSwitcher variant="mobile" isParentOpen={menuOpen} />
            {/* <MobileCTAButton type="button" onClick={() => setMenuOpen(false)}>
              <MessageIcon />
              Let's Talk
            </MobileCTAButton> */}
            <Button>Let's Talk</Button>
          </MobileFooter>
        </PanelInner>
      </MobilePanel>
    </HeaderWrapper>
  );
}
