
import SectionHeading from "../components/SectionHeading.jsx";

export default function About() {
  return (
    <section id="about" className="section-shell section-pad">
      <div className="container">
        <SectionHeading
          eyebrow="GET TO KNOW ME"
          title="About Me."
          description="A little about my background, experience, and journey as a developer."
        />

        <div className="about-grid">
          <div className="about-main card-surface">
            <span className="card-index">ABOUT</span>

            <h3>
              Curious by nature.<br />
              <span>Developer by choice.</span>
            </h3>

            <p>
              I am a Computer Science and Engineering student passionate
              about full-stack web development and software engineering.
              I enjoy building practical, user-focused applications and
              turning ideas into simple, effective digital solutions.
            </p>

            <div className="about-education">
              <h4>B.E. Computer Science and Engineering</h4>
              <p>ACGCET, Karaikudi · 2024–2028</p>
              <span>Anna University</span>
            </div>
          </div>

          <div className="about-side">
            <div className="mini-stat card-surface">
              <strong>2,000+</strong>
              <p>Student results published & supported</p>
            </div>

            <div className="mini-stat card-surface">
              <strong>200+</strong>
              <p>Alumni & non-alumni users</p>
            </div>

            <div className="mini-stat card-surface">
              <strong>04</strong>
              <p>Featured projects</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
