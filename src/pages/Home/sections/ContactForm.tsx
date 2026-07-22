// src/components/ContactForm/ContactForm.tsx

import { useState } from "react";
import type { FormEvent } from "react";
import styled from "styled-components";
import SectionLabel from "../../../materials/SectionLabel";
import TextInput from "../../../materials/TextInput";
import TextArea from "../../../materials/TextArea";
import ContactIllustration from "../../../assets/utils/ContactIllustration";
import Button from "../../../materials/Button";

const Section = styled.section`
  padding: ${({ theme }) => theme.spacing.section} 0;
  background: ${({ theme }) => theme.colors.background.body};
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.spacing.container};
  margin: 0 auto;
  padding: 0 clamp(${({ theme }) => theme.spacing.xl}, 9%, 150px);

  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xxl};

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const FormColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

const Heading = styled.h2`
  font-family: ${({ theme }) => theme.typography.family.heading};
  font-size: ${({ theme }) => theme.typography.size.h3};
  font-weight: ${({ theme }) => theme.typography.weight.regular};
  color: ${({ theme }) => theme.colors.primary};
  line-height: ${({ theme }) => theme.typography.lineHeight.heading};
  margin: 0 0 ${({ theme }) => theme.spacing.sm};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing.sm};
`;

const SubmitButton = styled(Button)`
  align-self: flex-start;
  width: 100%;

  @media (max-width: 900px) {
    align-self: center;
  }
`;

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

interface ContactFormProps {
  onSubmit?: (values: ContactFormValues) => void;
}

export default function ContactForm({ onSubmit }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange =
    (field: keyof ContactFormValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      onSubmit?.(values);
      setValues(INITIAL_VALUES);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section>
      <Container>
        <FormColumn>
          <SectionLabel>Contact</SectionLabel>
          <Heading>Get In Touch</Heading>

          <Form onSubmit={handleSubmit}>
            <TextInput
              type="text"
              name="name"
              placeholder="Name:"
              value={values.name}
              onChange={handleChange("name")}
              required
            />
            <TextInput
              type="email"
              name="email"
              placeholder="Email:"
              value={values.email}
              onChange={handleChange("email")}
              required
            />
            <TextArea
              name="message"
              placeholder="Write Message :"
              minHeight="180px"
              value={values.message}
              onChange={handleChange("message")}
              required
            />

            <SubmitButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Contact Us"}
            </SubmitButton>
          </Form>
        </FormColumn>

        <ContactIllustration />
      </Container>
    </Section>
  );
}
