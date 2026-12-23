import { Link } from "react-router-dom";
import "../styles/CareerGuidance.css";

const WHATSAPP_NUMBER = "918512074075";
const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello AI Orbit Academy, I would like free career guidance."
)}`;

const careerTracks = [
  {
    number: "01",
    title: "Website Designing",
    category: "Creative + Technology",
    description:
      "Turn ideas into beautiful, user-friendly websites. Build practical skills in layout, responsive design and modern web tools.",
    skills: ["HTML & CSS", "Responsive Design", "UI Basics"],
    roles: ["Web Designer", "UI Design Assistant"],
    slug: "website-designing",
  },
  {
    number: "02",
    title: "Web Development",
    category: "Technology",
    description:
      "Learn how websites work behind the scenes and develop the skills to create interactive, functional web experiences.",
    skills: ["JavaScript", "React Basics", "Web Projects"],
    roles: ["Frontend Developer Trainee", "Web Developer"],
    slug: "web-development",
  },
  {
    number: "03",
    title: "Graphic Designing",
    category: "Creative",
    description:
      "Create visual content for brands, campaigns and digital platforms while developing a strong design foundation.",
    skills: ["Design Principles", "Social Creatives", "Branding"],
    roles: ["Graphic Designer", "Creative Assistant"],
    slug: "graphic-designing",
  },
  {
    number: "04",
    title: "Digital Marketing",
    category: "Business + Digital",
    description:
      "Understand how brands reach people online through content, search, social media and campaign planning.",
    skills: ["SEO Basics", "Social Media", "Content Strategy"],
    roles: ["Digital Marketing Executive", "Social Media Assistant"],
    slug: "digital-marketing",
  },
  {
    number: "05",
    title: "HR Training",
    category: "People + Business",
    description:
      "Build workplace communication and people-management foundations for recruitment and human resources roles.",
    skills: ["Recruitment Basics", "Communication", "HR Operations"],
    roles: ["HR Assistant", "Recruitment Coordinator"],
    slug: "hr-training",
  },
  {
    number: "06",
    title: "Basic Computer",
    category: "Digital Foundation",
    description:
      "Get comfortable with essential computer operations and everyday productivity tools for study and work.",
    skills: ["Computer Basics", "Office Tools", "Internet Skills"],
    roles: ["Computer Operator", "Office Assistant"],
    slug: "basic-computer",
  },
  {
    number: "07",
    title: "Spoken English",
    category: "Communication",
    description:
      "Improve everyday English, confidence and professional communication through guided speaking practice.",
    skills: ["Speaking Practice", "Vocabulary", "Interview Skills"],
    roles: ["Customer Support", "Front Desk Executive"],
    slug: "spoken-english",
  },
];

const steps = [
  {
    number: "01",
    title: "Discover your direction",
    text: "Talk about your interests, current skills and the kind of work you want to explore.",
  },
  {
    number: "02",
    title: "Choose a learning path",
    text: "Compare relevant courses, understand what you will learn and select a practical starting point.",
  },
  {
    number: "03",
    title: "Learn by doing",
    text: "Build your knowledge through guided learning, practice activities and project-based experience.",
  },
  {
    number: "04",
    title: "Prepare for opportunities",
    text: "Work on communication, portfolio or interview readiness based on your chosen direction.",
  },
];

function CareerGuidance() {
  return (
    <div className="career-guidance-page">
      <main>
        <section className="cg-hero">
          <div className="cg-hero-glow cg-glow-one" />
          <div className="cg-hero-glow cg-glow-two" />
          <div className="cg-container cg-hero-layout">
            <div className="cg-hero-copy">
              <span className="cg-eyebrow">
                <span className="cg-eyebrow-dot" />
                LEARN • GROW • BUILD YOUR FUTURE
              </span>
              <h1>
                Build Your Skills.
                <br />
                Shape Your <span>Future.</span>
              </h1>
              <p>
                Find a learning direction that matches your interests. Explore
                practical courses, understand career possibilities and take
                your next step with confidence.
              </p>
              <div className="cg-hero-actions">
                <a className="cg-button cg-button-primary" href="#career-paths">
                  Explore Courses <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="cg-button cg-button-light"
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  Free Career Counselling
                </a>
              </div>
              <div className="cg-hero-note">
                <span className="cg-note-check">✓</span>
                A clear starting point for your learning journey
              </div>
            </div>

            <div className="cg-hero-visual" aria-label="Career growth roadmap illustration">
              <div className="cg-orbit orbit-outer" />
              <div className="cg-orbit orbit-inner" />
              <div className="cg-visual-center">
                <div className="cg-visual-icon">↗</div>
                <strong>Your Next Chapter</strong>
                <span>Starts with one skill</span>
              </div>
              <div className="cg-float-card cg-float-top">
                <span className="cg-float-symbol">✦</span>
                <div><b>Discover</b><small>Your interests</small></div>
              </div>
              <div className="cg-float-card cg-float-right">
                <span className="cg-float-symbol">⌘</span>
                <div><b>Develop</b><small>Practical skills</small></div>
              </div>
              <div className="cg-float-card cg-float-bottom">
                <span className="cg-float-symbol">↑</span>
                <div><b>Move forward</b><small>One step at a time</small></div>
              </div>
              <span className="cg-visual-spark spark-one">✧</span>
              <span className="cg-visual-spark spark-two">✦</span>
            </div>
          </div>
        </section>

        <section className="cg-intro cg-section">
          <div className="cg-container cg-intro-layout">
            <div>
              <span className="cg-section-kicker">YOUR JOURNEY, YOUR PACE</span>
              <h2>Not sure where to begin? <span>Start with a conversation.</span></h2>
            </div>
            <p>
              Choosing a course can feel confusing when there are so many
              options. Career guidance helps you connect your interests with
              useful skills, so you can make a more informed learning decision.
            </p>
          </div>
        </section>

        <section className="cg-journey cg-section">
          <div className="cg-container">
            <div className="cg-section-heading">
              <span className="cg-section-kicker">A SIMPLE ROADMAP</span>
              <h2>From learning to <span>your next opportunity.</span></h2>
              <p>A practical process to help you move ahead with clarity.</p>
            </div>
            <div className="cg-steps-grid">
              {steps.map((step) => (
                <article className="cg-step-card" key={step.number}>
                  <span className="cg-step-number">{step.number}</span>
                  <div className="cg-step-line" />
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cg-paths cg-section" id="career-paths">
          <div className="cg-container">
            <div className="cg-section-heading cg-paths-heading">
              <div>
                <span className="cg-section-kicker">EXPLORE YOUR OPTIONS</span>
                <h2>Find a skill path that <span>fits your goals.</span></h2>
                <p>Explore our learning areas and see where each one can take you.</p>
              </div>
              <span className="cg-course-count"><b>07</b> learning paths</span>
            </div>

            <div className="cg-course-grid">
              {careerTracks.map((track) => (
                <article className="cg-course-card" key={track.slug}>
                  <div className="cg-course-card-top">
                    <span className="cg-course-number">{track.number}</span>
                    <span className="cg-course-category">{track.category}</span>
                  </div>
                  <h3>{track.title}</h3>
                  <p className="cg-course-description">{track.description}</p>
                  <div className="cg-skill-list">
                    {track.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                  <div className="cg-role-preview">
                    <small>Possible career directions</small>
                    <strong>{track.roles.join(" · ")}</strong>
                  </div>
                  <Link className="cg-course-link" to={`/academy/courses/${track.slug}`}>
                    Explore this course <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              ))}
            </div>
            <p className="cg-disclaimer">
              Career directions are examples, not guaranteed job outcomes.
              Opportunities depend on your skills, practice and experience.
            </p>
          </div>
        </section>

        <section className="cg-guidance cg-section">
          <div className="cg-container cg-guidance-panel">
            <div className="cg-guidance-mark">AO<span>.</span></div>
            <div className="cg-guidance-copy">
              <span className="cg-section-kicker">LET’S PLAN YOUR NEXT STEP</span>
              <h2>Your future is built one skill at a time.</h2>
              <p>
                Share what you want to learn. Our team can help you explore
                suitable course options and understand the next steps.
              </p>
            </div>
            <a
              className="cg-button cg-button-orange"
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              Talk to a Counsellor <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default CareerGuidance;
