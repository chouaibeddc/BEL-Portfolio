// src/components/ContactForm/ContactForm.tsx
//
// Design notes:
// - Your real TextInput / TextArea live on white, border-less, shadow-elevated
//   surfaces (shadows.xs / shadows.sm). The previous pass fought that with
//   borders and glow rings, which is why it felt inconsistent. This version
//   works WITH that language instead: one soft split card, shadow-based
//   depth throughout, and small additive touches (radius bump, a focus
//   accent bar, icons, motion) layered on top via styled(Component) —
//   the officially supported "extending styles" pattern, so no !important.

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import styled, { keyframes } from "styled-components";
import SectionLabel from "../../../materials/SectionLabel";
import TextInput from "../../../materials/TextInput";
import TextArea from "../../../materials/TextArea";
import ContactIllustration from "../../../assets/utils/ContactIllustration";
import Button from "../../../materials/Button";
import { useTranslation } from "react-i18next";

/* -------------------------------------------------------------------------- */
/*  helpers                                                                    */
/* -------------------------------------------------------------------------- */

const hexToRgba = (hex: string, alpha: number) => {
  const sanitized = hex.replace("#", "");
  const bigint = parseInt(sanitized, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

/* -------------------------------------------------------------------------- */
/*  animations                                                                 */
/* -------------------------------------------------------------------------- */

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: translateY(0); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const floatSoft = keyframes`
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(10px, -14px); }
`;

const slowRotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const pulseRing = keyframes`
  0% { box-shadow: 0 0 0 0 var(--pulse-color); }
  70% { box-shadow: 0 0 0 8px transparent; }
  100% { box-shadow: 0 0 0 0 transparent; }
`;

const popIn = keyframes`
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
`;

/* -------------------------------------------------------------------------- */
/*  section / card shell                                                       */
/* -------------------------------------------------------------------------- */

const Section = styled.section`
  padding: ${({ theme }) => theme.spacing.section} 0;
  background: ${({ theme }) => theme.colors.background.section};
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.spacing.container};
  margin: 0 auto;
  padding: 0 clamp(${({ theme }) => theme.spacing.xl}, 9%, 150px);
`;

const OuterCard = styled.div`
  display: grid;
  grid-template-columns: 1fr 0.9fr;
  align-items: stretch;
  background: ${({ theme }) => theme.colors.background.card};
  border-radius: ${({ theme }) => theme.radius.xl};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

/* -------------------------------------------------------------------------- */
/*  form side                                                                  */
/* -------------------------------------------------------------------------- */

const FormPanel = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.xxl};

  @media (max-width: 900px) {
    padding: ${({ theme }) => `${theme.spacing.xl} ${theme.spacing.lg}`};
  }

  @media (max-width: 480px) {
    padding: ${({ theme }) => `${theme.spacing.lg} ${theme.spacing.md}`};
  }
`;

const Heading = styled.h2`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: clamp(28px, 4vw, ${({ theme }) => theme.typography.size.h3});
  font-weight: ${({ theme }) => theme.typography.weight.regular};
  color: ${({ theme }) => theme.colors.primary};
  line-height: ${({ theme }) => theme.typography.lineHeight.heading};
  margin: ${({ theme }) => theme.spacing.xxs} 0
    ${({ theme }) => theme.spacing.xs};
`;

const Subtitle = styled.p`
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.body};
  line-height: ${({ theme }) => theme.typography.lineHeight.body};
  color: ${({ theme }) => theme.colors.text.secondary};
  max-width: 42ch;
  margin: 0 0 ${({ theme }) => theme.spacing.sm};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  opacity: 0;
  animation: ${fadeInUp} 0.5s ease both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 1;
  }
`;

const FieldLabel = styled.label`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xxs};
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  font-weight: ${({ theme }) => theme.typography.weight.medium};
  letter-spacing: 0.02em;
  color: ${({ theme }) => theme.colors.text.primary};

  svg {
    color: ${({ theme }) => theme.colors.primary};
    flex-shrink: 0;
  }
`;

/* Extends the real TextInput/TextArea — never overrides their border-less,
   shadow-elevated look. Adds: a slightly larger radius to match the card's
   language, and a focus accent bar layered into the existing shadow. */
const StyledTextInput = styled(TextInput)`
  box-sizing: border-box;
  max-width: 100%;
  border-radius: ${({ theme }) => theme.radius.md};

  &:focus {
    box-shadow:
      ${({ theme }) => theme.shadows.sm},
      inset 3px 0 0 ${({ theme }) => theme.colors.primary};
  }
`;

const StyledTextArea = styled(TextArea)`
  box-sizing: border-box;
  max-width: 100%;
  border-radius: ${({ theme }) => theme.radius.md};

  &:focus {
    box-shadow:
      ${({ theme }) => theme.shadows.sm},
      inset 3px 0 0 ${({ theme }) => theme.colors.primary};
  }
`;

/* -------------------------------------------------------------------------- */
/*  submit button                                                              */
/* -------------------------------------------------------------------------- */

const SubmitButtonWrapper = styled.div`
  opacity: 0;
  animation: ${fadeInUp} 0.5s ease both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 1;
  }
`;

/* Extends Button — its own background/hover/active/focus-visible states are
   untouched, we only layer a lift + shine sweep + icon gap on top. */
const StyledSubmitButton = styled(Button)`
  position: relative;
  box-sizing: border-box;
  width: 100%;
  gap: ${({ theme }) => theme.spacing.xs};
  overflow: hidden;
  isolation: isolate;
  transition:
    transform ${({ theme }) => theme.transitions.fast},
    box-shadow ${({ theme }) => theme.transitions.normal};

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background: linear-gradient(
      115deg,
      transparent 20%,
      ${({ theme }) => hexToRgba(theme.colors.white, 0.25)} 45%,
      transparent 70%
    );
    transform: translateX(-120%);
    transition: transform 0.6s ease;
  }

  &:hover:not(:disabled) {
    transform: translateY(-2px);
  }

  &:hover:not(:disabled)::after {
    transform: translateX(120%);
  }

  &:disabled {
    cursor: progress;
  }
`;

const Spinner = styled.span`
  width: 15px;
  height: 15px;
  border-radius: ${({ theme }) => theme.radius.circle};
  border: 2px solid ${({ theme }) => hexToRgba(theme.colors.white, 0.4)};
  border-top-color: currentColor;
  display: inline-block;

  @media (prefers-reduced-motion: no-preference) {
    animation: ${spin} 0.65s linear infinite;
  }
`;

/* -------------------------------------------------------------------------- */
/*  trust row + status message                                                 */
/* -------------------------------------------------------------------------- */

const TrustRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: -${({ theme }) => theme.spacing.xxs};
`;

const TrustItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xxs};
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.caption};
  color: ${({ theme }) => theme.colors.text.light};

  svg {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const StatusMessage = styled.p<{ $variant: "success" | "error" }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  margin: 0;
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.radius.sm};
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  font-weight: ${({ theme }) => theme.typography.weight.medium};
  color: ${({ theme, $variant }) =>
    $variant === "success"
      ? theme.colors.state.success
      : theme.colors.state.error};
  background: ${({ theme, $variant }) =>
    hexToRgba(
      $variant === "success"
        ? theme.colors.state.success
        : theme.colors.state.error,
      0.1,
    )};
  animation: ${popIn} 0.3s ease both;
`;

/* -------------------------------------------------------------------------- */
/*  icons (inline, currentColor, no external deps)                            */
/* -------------------------------------------------------------------------- */

const UserIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="M4 20c1.6-3.6 4.8-5.5 8-5.5S18.4 16.4 20 20"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const MailIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect
      x="3.5"
      y="5.5"
      width="17"
      height="13"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <path
      d="M4.5 7L12 12.5L19.5 7"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MessageIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M4 5.5H20V15.5H9L5 19V15.5H4V5.5Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

const SendIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M4 12L20 4L14 20L11 13L4 12Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  </svg>
);

const CheckIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="M8 12.5L10.8 15L16 9.5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ErrorIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="M12 7.5V13"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <circle cx="12" cy="16.3" r="1" fill="currentColor" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M12 3L19 6V11C19 16 16 19.5 12 21C8 19.5 5 16 5 11V6L12 3Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M9 12L11.2 14.2L15.5 9.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ClockIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M12 7.5V12L15 14"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* -------------------------------------------------------------------------- */
/*  illustration side                                                          */
/* -------------------------------------------------------------------------- */

const IllustrationPanel = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.lg};
  padding: ${({ theme }) => theme.spacing.xxl};
  overflow: hidden;
  background: linear-gradient(
    160deg,
    ${({ theme }) => hexToRgba(theme.colors.primary, 0.07)},
    ${({ theme }) => hexToRgba(theme.colors.accent, 0.12)}
  );

  @media (max-width: 900px) {
    padding: ${({ theme }) => `${theme.spacing.xl} ${theme.spacing.lg}`};
  }
`;

const ShapeBlob = styled.div`
  position: absolute;
  top: -60px;
  right: -60px;
  width: 220px;
  height: 220px;
  border-radius: ${({ theme }) => theme.radius.circle};
  background: ${({ theme }) => hexToRgba(theme.colors.primary, 0.16)};
  filter: blur(40px);
  pointer-events: none;

  @media (prefers-reduced-motion: no-preference) {
    animation: ${floatSoft} 9s ease-in-out infinite;
  }
`;

const ShapeRing = styled.svg`
  position: absolute;
  bottom: -40px;
  left: -40px;
  width: 160px;
  height: 160px;
  color: ${({ theme }) => theme.colors.accent};
  opacity: 0.5;
  pointer-events: none;

  @media (prefers-reduced-motion: no-preference) {
    animation: ${slowRotate} 40s linear infinite;
  }
`;

const DotCluster = styled.div`
  position: absolute;
  top: ${({ theme }) => theme.spacing.xl};
  left: ${({ theme }) => theme.spacing.xl};
  width: 64px;
  height: 64px;
  background-image: radial-gradient(
    ${({ theme }) => hexToRgba(theme.colors.primaryDark, 0.28)} 1.5px,
    transparent 1.5px
  );
  background-size: 12px 12px;
  pointer-events: none;

  @media (max-width: 900px) {
    display: none;
  }
`;

const IllustrationWrap = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 340px;
  opacity: 0;
  animation: ${fadeIn} 0.6s ease 0.1s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 1;
  }
`;

const AvailabilityBadge = styled.div`
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  background: ${({ theme }) => theme.colors.background.card};
  border-radius: ${({ theme }) => theme.radius.round};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  font-weight: ${({ theme }) => theme.typography.weight.medium};
  color: ${({ theme }) => theme.colors.text.primary};
  white-space: nowrap;
`;

const PulseDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: ${({ theme }) => theme.radius.circle};
  background: ${({ theme }) => theme.colors.state.success};
  --pulse-color: ${({ theme }) => hexToRgba(theme.colors.state.success, 0.45)};

  @media (prefers-reduced-motion: no-preference) {
    animation: ${pulseRing} 2s ease-out infinite;
  }
`;

/* -------------------------------------------------------------------------- */
/*  component                                                                  */
/* -------------------------------------------------------------------------- */

interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  message: "",
};

type FormStatus = "idle" | "success" | "error";

interface ContactFormProps {
  onSubmit?: (values: ContactFormValues) => void | Promise<void>;
}

export default function ContactForm({ onSubmit }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const resetTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimeout.current) clearTimeout(resetTimeout.current);
    };
  }, []);

  const handleChange =
    (field: keyof ContactFormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    try {
      await onSubmit?.(values);
      setValues(INITIAL_VALUES);
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
      if (resetTimeout.current) clearTimeout(resetTimeout.current);
      resetTimeout.current = setTimeout(() => setStatus("idle"), 5000);
    }
  };
  const { t } = useTranslation();
  return (
    <Section aria-labelledby="contact-heading">
      <Container>
        <OuterCard>
          <FormPanel>
            <SectionLabel>{t("ContactForm Section Label")}</SectionLabel>
            <Heading id="contact-heading">{t("ContactForm Heading")}</Heading>
            <Subtitle>{t("ContactForm Subtitle")}</Subtitle>

            <Form onSubmit={handleSubmit} noValidate>
              <FieldGroup style={{ animationDelay: "0.05s" }}>
                <FieldLabel htmlFor="contact-name">
                  <UserIcon />
                  {t("ContactForm Label Name")}
                </FieldLabel>
                <StyledTextInput
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="e.g. John Doe"
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange("name")}
                  required
                />
              </FieldGroup>

              <FieldGroup style={{ animationDelay: "0.1s" }}>
                <FieldLabel htmlFor="contact-email">
                  <MailIcon />
                  {t("ContactForm Label Email")}
                </FieldLabel>
                <StyledTextInput
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="e.g. john@email.com"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange("email")}
                  required
                />
              </FieldGroup>

              <FieldGroup style={{ animationDelay: "0.15s" }}>
                <FieldLabel htmlFor="contact-message">
                  <MessageIcon />
                  {t("ContactForm Label Message")}
                </FieldLabel>
                <StyledTextArea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me a little about your project..."
                  minHeight="150px"
                  value={values.message}
                  onChange={handleChange("message")}
                  required
                />
              </FieldGroup>

              <SubmitButtonWrapper style={{ animationDelay: "0.2s" }}>
                <StyledSubmitButton type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Spinner aria-hidden="true" />
                      {t("ContactForm Sending")}
                    </>
                  ) : (
                    <>
                      {t("ContactForm Send")}
                      <SendIcon />
                    </>
                  )}
                </StyledSubmitButton>
              </SubmitButtonWrapper>

              <TrustRow>
                <TrustItem>
                  <ClockIcon />
                  {t("ContactForm Replies within")}
                </TrustItem>
                <TrustItem>
                  <ShieldCheckIcon />
                  {t("ContactForm Info Stay Private")}
                </TrustItem>
              </TrustRow>

              {status !== "idle" && (
                <StatusMessage
                  role="status"
                  aria-live="polite"
                  $variant={status}
                >
                  {status === "success" ? (
                    <>
                      <CheckIcon />
                      {t("ContactForm Message Sent")}
                    </>
                  ) : (
                    <>
                      <ErrorIcon />
                      {t("ContactForm Something Wrong")}
                    </>
                  )}
                </StatusMessage>
              )}
            </Form>
          </FormPanel>

          <IllustrationPanel>
            <ShapeBlob aria-hidden="true" />
            <ShapeRing viewBox="0 0 160 160" aria-hidden="true">
              <circle
                cx="80"
                cy="80"
                r="72"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="6 10"
              />
            </ShapeRing>
            <DotCluster aria-hidden="true" />

            <IllustrationWrap>
              <ContactIllustration />
            </IllustrationWrap>

            <AvailabilityBadge>
              <PulseDot aria-hidden="true" />
              {t("ContactForm Availability")}
            </AvailabilityBadge>
          </IllustrationPanel>
        </OuterCard>
      </Container>
    </Section>
  );
}
