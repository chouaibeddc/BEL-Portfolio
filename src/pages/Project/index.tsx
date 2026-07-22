import styled from "styled-components";
import ProjectDetail from "./sections/ProjectDetail";
import {
  FiActivity,
  FiCalendar,
  FiCpu,
  FiCreditCard,
  FiFileText,
  FiGlobe,
  FiMapPin,
  FiNavigation,
  FiUsers,
  FiZap,
} from "react-icons/fi";
// import About from "./sections/About";
// import Services from "./sections/Services";
// import Projects from "./sections/Projects";
// import Contact from "./sections/Contact";

const ProjectContainer = styled.main`
  overflow-x: hidden;
`;

const projectData = {
  category: "Real Project",
  title: "Part JS",
  subtitle: "AI-Powered Parking Space Generator",
  description:
    "Part JS is a smart web application that helps users find and reserve parking spaces in real-time using AI algorithms and geolocation.",
  liveUrl: "https://partjs.example.com",
  githubUrl: "https://github.com/example/partjs",
  documentationUrl: "https://docs.partjs.example.com",
  images: [
    "https://via.placeholder.com/800x500/138086/FFFFFF?text=Dashboard",
    "https://via.placeholder.com/800x500/062628/FFFFFF?text=Map+View",
    "https://via.placeholder.com/800x500/4DB6AC/FFFFFF?text=Mobile+App",
    "https://via.placeholder.com/800x500/E7F2F3/138086?text=Settings",
  ],
  videos: ["https://example.com/video/demo.mp4"],
  screenshots: [
    "https://via.placeholder.com/800x450/138086/FFFFFF?text=Main+Screen",
    "https://via.placeholder.com/400x250/062628/FFFFFF?text=Screen+2",
    "https://via.placeholder.com/400x250/4DB6AC/FFFFFF?text=Screen+3",
    "https://via.placeholder.com/400x250/E7F2F3/138086?text=Screen+4",
    "https://via.placeholder.com/400x250/138086/FFFFFF?text=Screen+5",
  ],
  details: {
    type: "Real Client Project",
    client: "Parkit Solutions",
    role: "Full Stack Developer",
    duration: "3 Months",
    completed: "June 2024",
    started: "March 2024",
    status: "Completed",
    projectType: "Real Client Project",
    teamSize: "2 Developers",
  },
  overview:
    "Part JS is an AI-powered parking management platform that helps users find, reserve, and manage parking spaces in real-time. It provides live availability, smart recommendations, and secure payments.",
  keyFeatures: [
    {
      icon: <FiMapPin />,
      title: "Real-time Availability",
      description: "View live parking space availability.",
    },
    {
      icon: <FiCpu />,
      title: "Smart Recommendations",
      description: "AI suggests the best parking options.",
    },
    {
      icon: <FiCalendar />,
      title: "Online Reservations",
      description: "Book your spot in advance.",
    },
    {
      icon: <FiCreditCard />,
      title: "Secure Payments",
      description: "Multiple payment methods with security.",
    },
    {
      icon: <FiNavigation />,
      title: "Navigation Integration",
      description: "Get directions to your parking spot.",
    },
    {
      icon: <FiFileText />,
      title: "History & Receipts",
      description: "Access your booking history and invoices.",
    },
  ],
  technologies: [
    {
      category: "Frontend",
      items: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Redux Toolkit",
        "Leaflet.js",
      ],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express.js", "JWT", "REST API", "Socket.io"],
    },
    {
      category: "Database & Tools",
      items: ["PostgreSQL", "Redis", "Docker", "Git", "GitHub Actions"],
    },
  ],
  challenges: [
    "Building real-time availability system",
    "Implementing AI recommendation engine",
    "Integrating secure payment gateway",
    "Optimizing performance for large datasets",
  ],
  results: [
    "30% increase in parking space utilization",
    "Reduced search time by 60%",
    "High user satisfaction and positive feedback",
    "Scalable architecture for future growth",
  ],
  highlights: [
    { icon: <FiZap />, value: "12+", label: "Main Features" },
    { icon: <FiGlobe />, value: "8+", label: "API Endpoints" },
    { icon: <FiUsers />, value: "1000+", label: "Users" },
    { icon: <FiActivity />, value: "99.9%", label: "Uptime" },
  ],
};

// Usage:
export default function Project() {
  return (
    <ProjectContainer>
      <ProjectDetail project={projectData} />
    </ProjectContainer>
  );
}
