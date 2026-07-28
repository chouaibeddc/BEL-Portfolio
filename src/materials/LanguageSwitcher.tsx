import { useEffect, useRef, useState } from "react";
import styled, { css } from "styled-components";

export interface Language {
  code: string;
  label: string;
  short: string;
}

/* Placeholder languages — swap for whatever locales you end up supporting */
const DEFAULT_LANGUAGES: Language[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "ar", label: "العربية", short: "AR" },
];

interface LanguageSwitcherProps {
  languages?: Language[];
  currentLanguage?: string;
  onChange?: (code: string) => void;
  /** "desktop" renders a dropdown; "mobile" renders a trigger that opens a top popup */
  variant?: "desktop" | "mobile";
  /** For the mobile variant: pass the parent drawer's open state so the popup
   *  closes itself automatically if the drawer is closed while it's open. */
  isParentOpen?: boolean;
}

const reducedMotion = css`
  @media (prefers-reduced-motion: reduce) {
    transition: none !important;
    animation: none !important;
  }
`;

/* ---------- shared icons ---------- */

const GlobeIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M3 12h18M12 3c2.5 2.6 3.8 5.8 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.8-3.8-9s1.3-6.4 3.8-9Z"
      stroke="currentColor"
      strokeWidth="1.6"
    />
  </svg>
);

const ChevronIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6 9l6 6 6-6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CloseIcon = () => (
  <svg
    width="16"
    height="16"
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

const CheckIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5 12.5l4.5 4.5L19 7"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ---------- desktop dropdown ---------- */

const Wrapper = styled.div`
  position: relative;
`;

const Trigger = styled.button<{ $open: boolean }>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: ${({ theme }) => `${theme.spacing.xxs} ${theme.spacing.sm}`};
  background: transparent;
  border: ${({ theme }) => theme.borders.thin};
  border-radius: ${({ theme }) => theme.radius.round};
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  font-weight: ${({ theme }) => theme.typography.weight.medium};
  cursor: pointer;
  transition: ${({ theme }) => theme.transitions.fast};

  &:hover,
  &:focus-visible {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
    outline: none;
  }

  svg {
    transition: ${({ theme }) => theme.transitions.fast};
    transform: rotate(${({ $open }) => ($open ? "180deg" : "0deg")});
  }

  ${reducedMotion}
`;

const Dropdown = styled.ul<{ $open: boolean }>`
  list-style: none;
  margin: 0;
  padding: ${({ theme }) => theme.spacing.xxs};
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  min-width: 150px;
  background: ${({ theme }) => theme.colors.background.card};
  border: ${({ theme }) => theme.borders.thin};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadows.md};
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  visibility: ${({ $open }) => ($open ? "visible" : "hidden")};
  transform: translateY(${({ $open }) => ($open ? "0" : "-8px")});
  transition: ${({ theme }) => theme.transitions.normal};
  z-index: 200;

  ${reducedMotion}
`;

const Option = styled.li<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.sm}`};
  border-radius: ${({ theme }) => theme.radius.sm};
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  font-weight: ${({ theme, $active }) =>
    $active
      ? theme.typography.weight.semiBold
      : theme.typography.weight.regular};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.primary : theme.colors.text.primary};
  background: ${({ theme, $active }) =>
    $active ? theme.colors.background.section : "transparent"};
  cursor: pointer;
  transition: ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.background.section};
    color: ${({ theme }) => theme.colors.primary};
  }

  ${reducedMotion}
`;

/* ---------- mobile trigger row ---------- */

const MobileTrigger = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
  background: ${({ theme }) => theme.colors.background.section};
  border: ${({ theme }) => theme.borders.thin};
  border-radius: ${({ theme }) => theme.radius.md};
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  font-weight: ${({ theme }) => theme.typography.weight.medium};
  cursor: pointer;
  transition: ${({ theme }) => theme.transitions.fast};

  &:hover,
  &:focus-visible {
    border-color: ${({ theme }) => theme.colors.primary};
    outline: none;
  }

  ${reducedMotion}
`;

const MobileTriggerLeft = styled.span`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const MobileTriggerRight = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
`;

/* ---------- mobile popup (pops from the top, own overlay + close button) ---------- */

const PopupOverlay = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  background: ${({ theme }) => theme.colors.background.overlay};
  backdrop-filter: blur(2px);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  visibility: ${({ $open }) => ($open ? "visible" : "hidden")};
  transition: ${({ theme }) => theme.transitions.normal};
  z-index: 1200;

  ${reducedMotion}
`;

const PopupSheet = styled.div<{ $open: boolean }>`
  position: fixed;
  top: ${({ theme }) => theme.spacing.lg};
  left: 50%;
  width: min(360px, 90vw);
  background: ${({ theme }) => theme.colors.background.card};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  padding: ${({ theme }) => theme.spacing.lg};
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  visibility: ${({ $open }) => ($open ? "visible" : "hidden")};
  transform: translate(-50%, ${({ $open }) => ($open ? "0" : "-16px")});
  transition: ${({ theme }) => theme.transitions.normal};
  z-index: 1300;

  ${reducedMotion}
`;

const PopupHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const PopupTitle = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  font-weight: ${({ theme }) => theme.typography.weight.semiBold};
  color: ${({ theme }) => theme.colors.text.primary};
  text-transform: uppercase;
  letter-spacing: 0.06em;
`;

const PopupCloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: ${({ theme }) => theme.radius.circle};
  border: ${({ theme }) => theme.borders.thin};
  background: transparent;
  color: ${({ theme }) => theme.colors.text.secondary};
  cursor: pointer;
  transition: ${({ theme }) => theme.transitions.fast};

  &:hover,
  &:focus-visible {
    background: ${({ theme }) => theme.colors.background.section};
    color: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
    outline: none;
  }

  ${reducedMotion}
`;

const PopupList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const PopupOption = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid
    ${({ theme, $active }) => ($active ? theme.colors.primary : "transparent")};
  background: ${({ theme, $active }) =>
    $active ? theme.colors.background.section : "transparent"};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.primary : theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.body};
  font-weight: ${({ theme, $active }) =>
    $active
      ? theme.typography.weight.semiBold
      : theme.typography.weight.regular};
  cursor: pointer;
  transition: ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.background.section};
  }

  ${reducedMotion}
`;

const OptionLeft = styled.span`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const OptionCode = styled.span`
  font-size: ${({ theme }) => theme.typography.size.caption};
  color: ${({ theme }) => theme.colors.text.light};
`;

/* ---------- component ---------- */

export default function LanguageSwitcher({
  languages = DEFAULT_LANGUAGES,
  currentLanguage = "en",
  onChange,
  variant = "desktop",
  isParentOpen = true,
}: LanguageSwitcherProps) {
  // Track if the user explicitly requested the popup to be open
  const [isManuallyOpened, setIsManuallyOpened] = useState(false);
  const [active, setActive] = useState(currentLanguage);
  const ref = useRef<HTMLDivElement>(null);

  // Derive the actual open state: it's only open if manually opened AND parent is open.
  // This elegantly avoids cascading renders by removing the need for a synchronizing useEffect.
  const open = isManuallyOpened && isParentOpen;

  // Desktop: close on outside click
  useEffect(() => {
    if (variant !== "desktop") return;
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsManuallyOpened(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [variant]);

  const handleSelect = (code: string) => {
    setActive(code);
    setIsManuallyOpened(false);
    onChange?.(code);
  };

  const activeLanguage =
    languages.find((lang) => lang.code === active) ?? languages[0];

  if (variant === "mobile") {
    return (
      <>
        <MobileTrigger
          type="button"
          onClick={() => isParentOpen && setIsManuallyOpened(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
        >
          <MobileTriggerLeft>
            <GlobeIcon />
            Language
          </MobileTriggerLeft>
          <MobileTriggerRight>
            {activeLanguage.short}
            <ChevronIcon />
          </MobileTriggerRight>
        </MobileTrigger>

        <PopupOverlay
          $open={open}
          onClick={() => setIsManuallyOpened(false)}
          aria-hidden="true"
        />
        <PopupSheet
          $open={open}
          role="dialog"
          aria-modal="true"
          aria-label="Choose language"
        >
          <PopupHeader>
            <PopupTitle>Choose language</PopupTitle>
            <PopupCloseButton
              type="button"
              onClick={() => setIsManuallyOpened(false)}
              aria-label="Close language menu"
            >
              <CloseIcon />
            </PopupCloseButton>
          </PopupHeader>
          <PopupList role="radiogroup">
            {languages.map((lang) => (
              <PopupOption
                key={lang.code}
                type="button"
                $active={lang.code === active}
                role="radio"
                aria-checked={lang.code === active}
                onClick={() => handleSelect(lang.code)}
              >
                <OptionLeft>
                  {lang.label}
                  <OptionCode>{lang.short}</OptionCode>
                </OptionLeft>
                {lang.code === active && <CheckIcon />}
              </PopupOption>
            ))}
          </PopupList>
        </PopupSheet>
      </>
    );
  }

  return (
    <Wrapper ref={ref}>
      <Trigger
        type="button"
        $open={open}
        onClick={() => setIsManuallyOpened((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <GlobeIcon />
        {activeLanguage.short}
        <ChevronIcon />
      </Trigger>
      <Dropdown $open={open} role="listbox">
        {languages.map((lang) => (
          <Option
            key={lang.code}
            $active={lang.code === active}
            role="option"
            aria-selected={lang.code === active}
            onClick={() => handleSelect(lang.code)}
          >
            {lang.label}
            <span>{lang.short}</span>
          </Option>
        ))}
      </Dropdown>
    </Wrapper>
  );
}
