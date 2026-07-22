// src/components/TestimonialsSection/TestimonialsSection.tsx

import { useState } from "react";
import styled from "styled-components";
import { FaStar } from "react-icons/fa";
import { FiStar } from "react-icons/fi";

import SectionLabel from "../../../materials/SectionLabel";

// ---------------------------------------------------------------------------
// Types & data — extend or replace this list freely, nothing else needs to change.
// ---------------------------------------------------------------------------

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number; // 1 - 5
  avatarUrl: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "elena-rossi",
    name: "Elena Rossi",
    role: "Marketing Director",
    quote:
      "The whole process was smooth from start to finish. Every request was handled quickly and the final result looked even better than what we imagined.",
    rating: 5,
    avatarUrl: "https://i.pravatar.cc/150?img=47",
  },
  {
    id: "james-okafor",
    name: "James Okafor",
    role: "Startup Founder",
    quote:
      "Great communication and real attention to detail. He caught issues I hadn't even thought about and suggested solid improvements along the way.",
    rating: 5,
    avatarUrl: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: "mark-cuban",
    name: "Mark Cuban",
    role: "Business Man",
    quote:
      "I'm a very particular person who likes to order a site done. I just told him an idea without any clear plan he did his research and made the website with quite a lot of details. Also, he always responded to me quickly.",
    rating: 5,
    avatarUrl: "https://i.pravatar.cc/150?img=33",
  },
  {
    id: "sofia-martins",
    name: "Sofia Martins",
    role: "Product Manager",
    quote:
      "Reliable, fast and easy to work with. Deadlines were respected and every change I asked for was implemented without any hassle.",
    rating: 4,
    avatarUrl: "https://i.pravatar.cc/150?img=45",
  },
  {
    id: "lucas-bernard",
    name: "Lucas Bernard",
    role: "Small Business Owner",
    quote:
      "Exactly what our shop needed. The new site is fast, looks professional and customers keep telling us how easy it is to use.",
    rating: 5,
    avatarUrl: "https://i.pravatar.cc/150?img=14",
  },
  {
    id: "amina-haddad",
    name: "Amina Haddad",
    role: "Freelance Designer",
    quote:
      "Great eye for design and even better at turning feedback into real improvements. Would happily work together again on future projects.",
    rating: 5,
    avatarUrl: "https://i.pravatar.cc/150?img=25",
  },
];

const DEFAULT_ACTIVE_INDEX = 2; // Mark Cuban, to match the reference layout

// ---------------------------------------------------------------------------
// Styled components
// ---------------------------------------------------------------------------

const Section = styled.section`
  position: relative;
  overflow: hidden;
  padding: ${({ theme }) => theme.spacing.section} 0;
  background: ${({ theme }) => theme.colors.background.section};
`;

const BackgroundBlob = styled.div`
  position: absolute;
  bottom: -18%;
  left: -12%;
  width: 55%;
  aspect-ratio: 1 / 1;
  border-radius: ${({ theme }) => theme.radius.circle};
  background: ${({ theme }) => theme.colors.background.footer};
  opacity: 0.6;
`;

const Container = styled.div`
  position: relative;
  z-index: 1;

  max-width: 720px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.xl};

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  text-align: center;
`;

const LabelRow = styled.div`
  display: flex;
  justify-content: center;
`;

const Heading = styled.h2`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h3};
  font-weight: ${({ theme }) => theme.typography.weight.regular};
  color: ${({ theme }) => theme.colors.primary};
  line-height: ${({ theme }) => theme.typography.lineHeight.heading};
  margin: 0;
`;

const StarRow = styled.div`
  display: flex;
  gap: 4px;
  color: ${({ theme }) => theme.colors.secondary};
  font-size: 16px;

  svg:last-child {
    color: ${({ theme }) => theme.colors.border.dark};
  }
`;

const Quote = styled.p`
  max-width: 60ch;
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.body};
  line-height: ${({ theme }) => theme.typography.lineHeight.body};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin: 0;
`;

const AvatarRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-top: ${({ theme }) => theme.spacing.sm};
  flex-wrap: wrap;
`;

const AvatarButton = styled.button<{ $active: boolean }>`
  padding: 0;
  border: none;
  cursor: pointer;
  background: transparent;
  border-radius: ${({ theme }) => theme.radius.circle};

  transition: ${({ theme }) => `transform ${theme.transitions.normal}`};

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 3px;
  }

  &:hover {
    transform: translateY(-2px);
  }

  img {
    display: block;
    border-radius: ${({ theme }) => theme.radius.circle};
    object-fit: cover;

    width: ${({ $active }) => ($active ? "68px" : "40px")};
    height: ${({ $active }) => ($active ? "68px" : "40px")};

    border: ${({ $active, theme }) =>
      $active
        ? `3px solid ${theme.colors.primary}`
        : `2px solid ${theme.colors.white}`};

    box-shadow: ${({ $active, theme }) =>
      $active ? theme.shadows.sm : "none"};
    opacity: ${({ $active }) => ($active ? 1 : 0.7)};

    transition: ${({ theme }) => `
      width ${theme.transitions.normal},
      height ${theme.transitions.normal},
      opacity ${theme.transitions.normal},
      border-color ${theme.transitions.normal}
    `};
  }

  @media (max-width: 500px) {
    img {
      width: ${({ $active }) => ($active ? "56px" : "34px")};
      height: ${({ $active }) => ($active ? "56px" : "34px")};
    }
  }
`;

const ClientName = styled.p`
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.body};
  font-weight: ${({ theme }) => theme.typography.weight.bold};
  color: ${({ theme }) => theme.colors.primary};
  margin: ${({ theme }) => theme.spacing.xs} 0 0;
`;

const ClientRole = styled.p`
  font-family: ${({ theme }) => theme.typography.family.body};
  font-size: ${({ theme }) => theme.typography.size.bodySmall};
  color: ${({ theme }) => theme.colors.text.light};
  margin: 0;
`;

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

interface TestimonialsSectionProps {
  eyebrow?: string;
  title?: string;
  testimonials?: Testimonial[];
}

export default function TestimonialsSection({
  eyebrow = "Testimonial",
  title = "Appreciations From My Clients",
  testimonials = TESTIMONIALS,
}: TestimonialsSectionProps) {
  const [activeId, setActiveId] = useState<string>(
    testimonials[DEFAULT_ACTIVE_INDEX]?.id ?? testimonials[0]?.id,
  );

  const active =
    testimonials.find((testimonial) => testimonial.id === activeId) ??
    testimonials[0];

  if (!active) return null;

  return (
    <Section>
      <BackgroundBlob />

      <Container>
        <LabelRow>
          <SectionLabel>{eyebrow}</SectionLabel>
        </LabelRow>

        <Heading>{title}</Heading>

        <StarRow aria-label={`${active.rating} out of 5 stars`}>
          {Array.from({ length: 5 }, (_, index) =>
            index < active.rating ? (
              <FaStar key={index} />
            ) : (
              <FiStar key={index} />
            ),
          )}
        </StarRow>

        <Quote>{active.quote}</Quote>

        <AvatarRow role="tablist" aria-label="Choose a testimonial">
          {testimonials.map((testimonial) => (
            <AvatarButton
              key={testimonial.id}
              type="button"
              role="tab"
              aria-selected={testimonial.id === active.id}
              aria-label={`Show testimonial from ${testimonial.name}`}
              $active={testimonial.id === active.id}
              onClick={() => setActiveId(testimonial.id)}
            >
              <img src={testimonial.avatarUrl} alt="" />
            </AvatarButton>
          ))}
        </AvatarRow>

        <ClientName>{active.name}</ClientName>
        <ClientRole>{active.role}</ClientRole>
      </Container>
    </Section>
  );
}
