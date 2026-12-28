import {
  FaJava, FaPython, FaJs, FaReact, FaHtml5, FaCss3Alt, FaAws,
  FaDocker, FaGitAlt, FaBootstrap, FaGithub, FaLinkedin, FaEnvelope,
  FaPhoneAlt, FaDatabase, FaCode, FaCloud
} from "react-icons/fa";
import { SiSpringboot, SiMysql, SiPostman, SiOpenai, SiGooglecloud } from "react-icons/si";

export const profile = {
  name: "Prabhat Mishra",
  role: "Full Stack Java Developer",
  email: "pm2440180@gmail.com",
  phone: "+91 63921 47312",
  github: "https://github.com/prabhatmishra109",
  linkedin: "https://linkedin.com/in/prabhat-mishra-5286ba366",
  summary: "Java Full Stack Developer skilled in building scalable web applications and RESTful services. Experienced in developing end-to-end solutions and integrating AI-powered features, with a focus on clean, efficient and maintainable code."
};

export const technologies = [
  { name: "Java", Icon: FaJava, group: "Language" },
  { name: "Spring Boot", Icon: SiSpringboot, group: "Backend" },
  { name: "React.js", Icon: FaReact, group: "Frontend" },
  { name: "MySQL", Icon: SiMysql, group: "Database" },
  { name: "JavaScript", Icon: FaJs, group: "Language" },
  { name: "Python", Icon: FaPython, group: "Language" },
  { name: "HTML5", Icon: FaHtml5, group: "Frontend" },
  { name: "CSS3", Icon: FaCss3Alt, group: "Frontend" },
  { name: "AWS", Icon: FaAws, group: "Cloud" },
  { name: "Docker", Icon: FaDocker, group: "DevOps" },
  { name: "Git", Icon: FaGitAlt, group: "Tools" },
  { name: "Bootstrap", Icon: FaBootstrap, group: "Frontend" },
  { name: "Postman", Icon: SiPostman, group: "Tools" },
  { name: "OpenAI", Icon: SiOpenai, group: "Generative AI" },
];

export const projects = [
  {
    number: "01",
    name: "LeadSales",
    category: "Full Stack Application",
    description: "A sales and lead management project. Explore the repository for implementation details, features and setup instructions.",
    stack: ["React", "Spring Boot", "MySQL"],
    url: "https://github.com/prabhatmishra109/LeadSales",
    accent: "violet",
    visual: "LEAD / SALES"
  },
  {
    number: "02",
    name: "Notesy",
    category: "AI-Powered Platform",
    description: "An AI-powered notes processing and sharing platform with note management, smart summarization and categorization.",
    stack: ["React.js", "Java", "Spring Boot", "MySQL", "Generative AI"],
    url: "https://github.com/prabhatmishra109/Notesy",
    accent: "blue",
    visual: "NOTES / AI"
  },
  {
    number: "03",
    name: "Student Management System",
    category: "Java Application",
    description: "A student management project. Visit the source code to explore its functionality and implementation.",
    stack: ["Java"],
    url: "https://github.com/prabhatmishra109/StudentManagementSystem",
    accent: "cyan",
    visual: "STUDENT / DATA"
  },
  {
    number: "04",
    name: "GlassKey Piano",
    category: "Interactive Web Project",
    description: "An interactive piano experience built for the browser. Open the repository to see the implementation.",
    stack: ["HTML", "CSS", "JavaScript"],
    url: "https://github.com/prabhatmishra109/glasskey-piano",
    accent: "pink",
    visual: "GLASSKEY / PIANO"
  },
  {
    number: "05",
    name: "Stylish Hair Groom & Spa Center",
    category: "Business Website",
    description: "A website project for a hair grooming and spa center. Explore the repository for its pages and features.",
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    url: "https://github.com/prabhatmishra109/Stylish-Hair-Groom-Spa-Center",
    accent: "orange",
    visual: "STYLE / STUDIO"
  }
];

export const skills = [
  { title: "Programming", items: "Java, Python, JavaScript, SQL" },
  { title: "Core Java", items: "OOPs, Collections, Exception Handling, Multithreading, Java 8+, Streams, JDBC, DSA" },
  { title: "Backend", items: "Spring Boot, Spring MVC, Spring Data JPA, Hibernate, REST APIs, Spring Security, JWT, Maven, Microservices" },
  { title: "Frontend", items: "HTML5, CSS3, JavaScript ES6+, React.js, Hooks, Router, Axios, Bootstrap, Responsive Design" },
  { title: "Generative AI", items: "Prompt Engineering, RAG, Spring AI, LLMs, OpenAI, Gemini" },
  { title: "Cloud & DevOps", items: "AWS (EC2, S3, IAM), Azure Basics, Docker, Kubernetes Basics, CI/CD, Git, GitHub" },
  { title: "Database & Tools", items: "MySQL, SQL, Joins, Postman, VS Code, STS, IntelliJ IDEA, Eclipse, MySQL Workbench" }
];