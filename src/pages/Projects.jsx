
import { useState } from "react";
import SectionHeading from "../components/SectionHeading.jsx";

const projects = [
  {
    number: "01",
    type: "LIVE WEBSITE · REAL-WORLD DEVELOPMENT",
    title: "ACGCET Website & PJC Fund Management",
    summary:
      "Maintained and enhanced the official college website, academic modules, and PJC Fund Management system.",
    features: [
      "Academic result publication and student services",
      "Alumni and non-alumni payment dashboards",
      "Installment tracking and admin approvals",
    ],
    contributions: [
      "Maintained and supported website services used by 2,000+ users.",
      "Maintained and published academic results for students.",
      "Worked on alumni and non-alumni dashboards, including payment tracking and installment management.",
      "Implemented administrative approval workflows and worked on IQAC filtering, events, bulletins, and academic modules.",
      "Improved data fetching and caching using TanStack Query and worked with AWS Lightsail, S3, SES, CloudFront, and GitHub Actions CI/CD.",
    ],
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "TanStack Query",
      "AWS",
      "GitHub Actions",
    ],
    liveLink: "https://accet.ac.in",
    githubLink: "",
  },
  {
    number: "02",
    type: "ALUMNI & STUDENT NETWORKING",
    title: "ACCET Connect",
    summary:
      "A networking platform connecting students and alumni for mentorship, professional connections, and career opportunities.",
    features: [
      "Role-based student, alumni, and admin dashboards",
      "Profiles and connection requests",
      "Direct Messages and Career Guidance sharing",
    ],
    contributions: [
      "Implemented role-based dashboards for students, alumni, and administrators.",
      "Built profile management and connection request features.",
      "Integrated job and internship sharing workflows.",
      "Implemented authentication using JWT.",
      "Developed administrative communication and platform management features.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MySQL", "JWT"],
    liveLink: "",
    githubLink: "https://github.com/ranjith-ran04/ACCET-CONNECT",
  },
  {
    number: "03",
    type: "ARTIFICIAL INTELLIGENCE · INTERVIEW PREPARATION",
    title: "MockMate – AI Mock Interview Platform",
    summary:
      "An AI-powered platform for aptitude, technical, and HR interview preparation with personalized feedback.",
    features: [
      "LLM-generated interview questions",
      "RAG-based study material retrieval",
      "AI answer evaluation and feedback",
    ],
    contributions: [
      "Integrated LLM APIs to generate interview questions and evaluate user answers.",
      "Implemented follow-up question generation based on user responses.",
      "Integrated RAG to retrieve relevant study materials.",
      "Organized aptitude, technical, and HR interview practice modes.",
      "Designed personalized AI feedback to help users improve their performance.",
    ],
    stack: ["React.js", "Node.js", "MongoDB", "LLM APIs", "RAG"],
   
  },
  {
    number: "04",
    type: "CYBERSECURITY · DEEPFAKE DETECTION",
    title: "VoiceGuard AI – Voice Deepfake Detection",
    summary:
      "A voice deepfake detection system that analyzes audio using Mel-spectrogram features and CNN-based classification.",
    features: [
      "Live audio streaming using WebSockets",
      "Mel-spectrogram feature extraction",
      "CNN-based voice classification",
    ],
    contributions: [
      "Designed live audio streaming through WebSockets.",
      "Implemented Mel-spectrogram extraction for audio feature analysis.",
      "Integrated a CNN model to classify real and potentially AI-generated audio.",
      "Designed risk score and detection status monitoring.",
      "Used MongoDB to store call analysis and detection records.",
    ],
    stack: ["Python", "FastAPI", "PyTorch", "WebSockets", "MongoDB"],
   
  },
];

export default function Projects() {
  const [flippedProject, setFlippedProject] = useState(null);

  const toggleCard = (number) => {
    setFlippedProject((current) =>
      current === number ? null : number
    );
  };

  return (
    <section id="projects" className="section-shell section-pad section-muted">
      <div className="container">
        <SectionHeading
          eyebrow="SELECTED WORK"
          title="Projects that solve problems."
          description="Practical applications across full-stack development, artificial intelligence, and cybersecurity."
        />

        <div className="projects-grid">
          {projects.map((project) => {
            const isFlipped = flippedProject === project.number;

            return (
              <article
                className={`project-flip-card ${isFlipped ? "is-flipped" : ""}`}
                key={project.number}
              >
                <div className="project-flip-inner">

                  {/* FRONT SIDE */}

                  <div className="project-face project-front card-surface">
                    <div className="project-top">
                      <span className="project-number">{project.number}</span>
                      <span className="project-type">{project.type}</span>
                    </div>

                    <div className="project-front-content">
                      <h3>{project.title}</h3>
                      <p>{project.summary}</p>

                      <h4>Key Features</h4>
                      <ul className="project-features">
                        {project.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>

                      {/* TECHNOLOGY STACK ON FRONT */}
                      <div className="project-front-stack">
                        <h4>Technology Stack</h4>
                        <div className="project-stack">
                          {project.stack.map((item) => (
                            <span key={item}>{item}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="project-front-footer">
                      <div className="project-front-links">
                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-button"
                          >
                            Live Website ↗
                          </a>
                        )}

                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-button project-github-button"
                          >
                            GitHub Repo ↗
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        className="flip-button"
                        onClick={() => toggleCard(project.number)}
                        aria-expanded={isFlipped}
                      >
                        My Contributions ↗
                      </button>
                    </div>
                  </div>

                  {/* BACK SIDE */}

                  <div className="project-face project-back card-surface">
                    <div className="project-back-header">
                      <span className="project-number">{project.number}</span>
                      <span className="project-back-label">
                        MY CONTRIBUTIONS
                      </span>
                    </div>

                    <h3>{project.title}</h3>

                    <ul className="project-contributions">
                      {project.contributions.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>

                    <div className="project-back-footer">
                      <div className="project-links">
                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-button"
                          >
                            Live Website ↗
                          </a>
                        )}

                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-button project-github-button"
                          >
                            GitHub ↗
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        className="flip-button back-button"
                        onClick={() => toggleCard(project.number)}
                      >
                        ← Back
                      </button>
                    </div>
                  </div>

                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
