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
                AI ORBIT ACADEMY <span className="cg-eyebrow-divider">|</span> CAREER GUIDANCE
              </span>
              <h1>
                Your Skills. Your Career.
                <br />
                <span>Your Future.</span>
              </h1>
              <h2 className="cg-hero-subheading">
                Turn Your Learning Into Opportunities.
              </h2>
              <p>
                Learn practical, job-ready skills with expert guidance, hands-on
                projects and a clear career roadmap. Whether you are a student,
                beginner or working professional, discover the right learning
                path and take confident steps towards your career goals.
              </p>
              <ul className="cg-benefit-list">
                <li><span aria-hidden="true">✓</span> Practical, Skill-Based Training</li>
                <li><span aria-hidden="true">✓</span> Career-Focused Learning Paths</li>
                <li><span aria-hidden="true">✓</span> Personalised Career Guidance</li>
              </ul>
              <div className="cg-hero-actions">
                <Link className="cg-button cg-button-primary" to="/academy/courses">
                  Explore Courses <span aria-hidden="true">→</span>
                </Link>
                <Link className="cg-button cg-button-light" to="/academy/inquiry">
                  Get Free Career Guidance
                </Link>
              </div>
            </div>

            <div className="cg-hero-visual" role="img" aria-label="Career growth roadmap: discover, learn, build, and grow">
              <div className="cg-roadmap-board">
                <div className="cg-roadmap-heading">
                  <span className="cg-roadmap-heading-icon" aria-hidden="true">↗</span>
                  <div>
                    <strong>A guided path forward</strong>
                    <span>Explore <i>•</i> Learn <i>•</i> Grow</span>
                  </div>
                </div>
                <svg className="cg-roadmap-connectors" viewBox="0 0 500 470" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M125 175 H375 C397 175 397 198 397 220 V340 C397 362 375 362 375 362 H125" />
                  <circle cx="125" cy="175" r="6" />
                  <circle cx="375" cy="175" r="6" />
                  <circle cx="375" cy="362" r="6" />
                  <circle cx="125" cy="362" r="6" />
                </svg>
                <div className="cg-roadmap-grid">
                  <article className="cg-roadmap-card cg-roadmap-discover">
                    <span className="cg-roadmap-step">01 <span>DISCOVER</span></span>
                    <span className="cg-roadmap-icon" aria-hidden="true">✦</span>
                    <h3>Discover</h3>
                    <p>Identify interests and strengths.</p>
                  </article>
                  <article className="cg-roadmap-card cg-roadmap-learn">
                    <span className="cg-roadmap-step">02 <span>LEARN</span></span>
                    <span className="cg-roadmap-icon" aria-hidden="true">⌘</span>
                    <h3>Learn</h3>
                    <p>Develop industry-relevant skills.</p>
                  </article>
                  <article className="cg-roadmap-card cg-roadmap-build">
                    <span className="cg-roadmap-step">03 <span>BUILD</span></span>
                    <span className="cg-roadmap-icon" aria-hidden="true">▧</span>
                    <h3>Build</h3>
                    <p>Create practical projects and portfolio.</p>
                  </article>
                  <article className="cg-roadmap-card cg-roadmap-grow">
                    <span className="cg-roadmap-step">04 <span>GROW</span></span>
                    <span className="cg-roadmap-icon" aria-hidden="true">↗</span>
                    <h3>Grow</h3>
                    <p>Prepare for career opportunities.</p>
                  </article>
                </div>
              </div>
              <div className="cg-journey-float">
                <span className="cg-journey-float-mark" aria-hidden="true">✦</span>
                <div><strong>Your Career Journey</strong><span>Learn • Practice • Grow</span></div>
              </div>
              <div className="cg-skills-float">
                <span aria-hidden="true">✓</span>
                <strong>Start with the right skills</strong>
              </div>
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
