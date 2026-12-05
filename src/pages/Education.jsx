
import SectionHeading from "../components/SectionHeading.jsx";

import {
  FaJava,
  FaPython,
  FaReact,
  FaHtml5,
  FaGithub,
  FaCloud,
} from "react-icons/fa";

import {
  SiJavascript,
  SiExpress,
  SiMysql,
  SiMongodb,
} from "react-icons/si";

import { VscTerminal } from "react-icons/vsc";
import { FiMonitor } from "react-icons/fi";

const groups = [
  {
    title: "Languages & Frameworks",
    items: [
      { name: "Java", icon: <FaJava /> },
      { name: "Python", icon: <FaPython /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "HTML & CSS", icon: <FaHtml5 /> },
      { name: "React JS", icon: <FaReact /> },
      { name: "Express JS", icon: <SiExpress /> },
    ],
  },
  {
    title: "Databases & Cloud",
    items: [
      { name: "MySQL", icon: <SiMysql /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      {
        name: "AWS Services",
        icon: <FaCloud />,
        description: "Lightsail · S3 · SES · CloudFront",
      },
    ],
  },
  {
    title: "Development Tools",
    items: [
      { name: "Git & GitHub", icon: <FaGithub /> },
      { name: "Thunder Client", icon: <VscTerminal /> },
      { name: "PuTTY", icon: <VscTerminal /> },
      { name: "WinSCP", icon: <FiMonitor /> },
    ],
  },
];

export default function Education() {
  return (
    <section id="skills" className="section-shell section-pad">
      <div className="container">

        <SectionHeading
          eyebrow="MY TOOLKIT"
          title="Skills & Technologies."
          description="Technologies and tools I use to build, test, maintain, and deploy web applications."
        />

        <div className="skills-bento">

          {groups.map((group, index) => (
            <article
              className={`skills-bento-card skills-bento-card-${index + 1}`}
              key={group.title}
            >

              <div className="skills-bento-header">
                <h3>{group.title}</h3>
              </div>

              <div className="skills-bento-items">

                {group.items.map((item) => (
                  <div className="skills-bento-item" key={item.name}>

                    <span className="skills-bento-icon">
                      {item.icon}
                    </span>

                    <span className="skills-bento-name">
                      {item.name}
                    </span>

                    {item.description && (
                      <span className="skills-bento-description">
                        {item.description}
                      </span>
                    )}

                  </div>
                ))}

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}
