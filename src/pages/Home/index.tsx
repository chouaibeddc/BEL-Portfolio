import styled from "styled-components";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import Stats from "./sections/Stats";
import ContactForm from "./sections/ContactForm";
import CompaniesSection from "./sections/CompaniesSection";
import SkillsSection from "./sections/SkillsSection";
import ProjectsSection from "./sections/ProjectsSection";
import TestimonialsSection from "./sections/TestimonialsSection";
// import About from "./sections/About";
// import Services from "./sections/Services";
// import Projects from "./sections/Projects";
// import Contact from "./sections/Contact";

const HomeContainer = styled.main`
  overflow-x: hidden;
`;

export default function Home() {
  return (
    <HomeContainer>
      <Hero />
      <About />
      <Services />
      <Stats />
      <SkillsSection />
      <ProjectsSection />
      <CompaniesSection />
      <TestimonialsSection />
      <ContactForm />
    </HomeContainer>
  );
}
