import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Award, BookOpen, BriefcaseBusiness, CheckCircle2,
  Code2, GraduationCap, Lightbulb, Monitor, Palette, Rocket,
  Target, Users, Megaphone, MessageCircle, Laptop, Globe,
  TrendingUp, HeartHandshake, Star
} from "lucide-react";
import "../styles/AcademyHome.css";

const courses = [
  { icon: Monitor, title: "Website Designing", text: "HTML, CSS, responsive layouts, UI/UX and Figma.", slug: "website-designing", tag: "Design" },
  { icon: Code2, title: "Web Development", text: "Build modern websites with practical development skills.", slug: "web-development", tag: "Technology" },
  { icon: Palette, title: "Graphic Designing", text: "Create impactful designs, branding and visual content.", slug: "graphic-designing", tag: "Creative" },
  { icon: Megaphone, title: "Digital Marketing", text: "Learn SEO, social media, ads and digital growth.", slug: "digital-marketing", tag: "Marketing" },
  { icon: BriefcaseBusiness, title: "HR Professional Training", text: "Understand recruitment, HR operations and workplace skills.", slug: "hr-training", tag: "Professional" },
  { icon: Laptop, title: "Basic Computer Course", text: "Build confidence with essential computer applications.", slug: "basic-computer", tag: "Foundation" },
  { icon: MessageCircle, title: "Spoken English", text: "Improve speaking, communication and interview confidence.", slug: "spoken-english", tag: "Communication" },
];

const services = [
  {
    icon: GraduationCap,
    number: "01",
    title: "Professional Skill Training",
    text: "Career-focused training designed to turn concepts into practical, job-ready skills through guided learning and hands-on projects.",
    points: ["Practical, structured lessons", "Projects and skill assessments", "Guidance from experienced trainers"]
  },
  {
    icon: HeartHandshake,
    number: "02",
    title: "Career & Job Readiness Support",
    text: "Get support to prepare for your next opportunity with a stronger portfolio, better communication and a confident professional approach.",
    points: ["Resume and portfolio guidance", "Interview preparation", "Career direction and mentoring"]
  }
];

const highlights = [
  { icon: Award, value: "12+ Years", label: "Training experience" },
  { icon: BookOpen, value: "7 Courses", label: "Career-focused programs" },
  { icon: Users, value: "Practical", label: "Learning approach" },
  { icon: TrendingUp, value: "Future Ready", label: "Skills for evolving careers" }
];

function AcademyHome() {
  return (
    <div className="academy-home">
      <main>
        {/* HERO */}
        <section className="ah-hero">
          <div className="ah-hero-glow ah-glow-one" />
          <div className="ah-hero-glow ah-glow-two" />
          <div className="ah-container ah-hero-grid">
            <div className="ah-hero-copy">
              <span className="ah-eyebrow"><span /> AI ORBIT ACADEMY · LEARN. CREATE. GROW.</span>
              <h1>Build Skills Today.<br /><em>Shape Your Future.</em></h1>
              <p className="ah-hero-lead">
                Learn practical digital and professional skills with expert guidance,
                hands-on projects and career-focused training.
              </p>
              <div className="ah-hero-actions">
                <Link to="/academy/courses" className="ah-btn ah-btn-orange">Explore Courses <ArrowRight size={18} /></Link>
                <Link to="/academy/career-guidance" className="ah-btn ah-btn-glass">Career Guidance <ArrowRight size={18} /></Link>
              </div>
              <div className="ah-trust-line">
                <span><CheckCircle2 size={16} /> Practical learning</span>
                <span><CheckCircle2 size={16} /> Career-focused skills</span>
              </div>
            </div>

            <div className="ah-hero-art" aria-label="Learning and career growth illustration">
              <div className="ah-orbit ah-orbit-a" />
              <div className="ah-orbit ah-orbit-b" />
              <div className="ah-art-main">
                <div className="ah-art-top"><span className="ah-live-dot" /> YOUR LEARNING JOURNEY</div>
                <div className="ah-art-cap"><GraduationCap size={56} strokeWidth={1.5} /></div>
                <h3>Skills that open doors.</h3>
                <p>Learn • Practice • Grow</p>
                <div className="ah-progress"><span /></div>
                <div className="ah-progress-label"><span>Learning progress</span><b>100% commitment</b></div>
              </div>
              <div className="ah-float-card ah-float-top"><Code2 size={20} /><span><b>Digital Skills</b><small>Learn by doing</small></span></div>
              <div className="ah-float-card ah-float-bottom"><Rocket size={20} /><span><b>Career Growth</b><small>Move forward</small></span></div>
              <div className="ah-spark ah-spark-one">✦</div>
              <div className="ah-spark ah-spark-two">✧</div>
            </div>
          </div>
          <div className="ah-hero-bottom"><span>01</span><span className="ah-bottom-line" /><span>YOUR NEXT CHAPTER STARTS HERE</span></div>
        </section>

        {/* EXPERIENCE STRIP */}
        <section className="ah-highlights">
          <div className="ah-container ah-highlight-grid">
            {highlights.map(({ icon: Icon, value, label }) => (
              <div className="ah-highlight" key={value}>
                <span className="ah-highlight-icon"><Icon size={22} /></span>
                <span><strong>{value}</strong><small>{label}</small></span>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section className="ah-section ah-about" id="about">
          <div className="ah-container ah-about-grid">
            <div className="ah-about-visual">
              <div className="ah-about-panel">
                <span className="ah-panel-kicker">EXPERIENCE THAT GUIDES YOU</span>
                <div className="ah-years"><strong>12</strong><span>+</span></div>
                <h3>Years of learning & training experience</h3>
                <p>Helping learners build skills with clarity, practice and purpose.</p>
                <div className="ah-panel-stamp"><Star size={15} fill="currentColor" /> LEARN WITH CONFIDENCE</div>
              </div>
              <div className="ah-about-mini"><Lightbulb size={21} /><span><b>Learn with purpose</b><small>Skills for real opportunities</small></span></div>
            </div>
            <div className="ah-section-copy">
              <span className="ah-section-label">ABOUT AI ORBIT ACADEMY</span>
              <h2>More than a course.<br /><em>A step towards your future.</em></h2>
              <p>
                AI Orbit Academy is a skill-development learning platform focused on
                helping students, beginners and working professionals grow with
                practical knowledge. Our programs cover technology, design,
                marketing and essential professional skills.
              </p>
              <p>
                With 12+ years of training experience across our course areas, we
                believe learning should be clear, hands-on and connected to real
                career goals—not limited to theory.
              </p>
              <Link to="/academy/career-guidance" className="ah-text-link">Discover your career path <ArrowRight size={17} /></Link>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="ah-section ah-services" id="services">
          <div className="ah-container">
            <div className="ah-section-heading">
              <span className="ah-section-label">WHAT WE OFFER</span>
              <h2>Training that takes you <em>forward.</em></h2>
              <p>Two connected services to help you learn new skills and prepare for your next step.</p>
            </div>
            <div className="ah-service-grid">
              {services.map(({ icon: Icon, number, title, text, points }) => (
                <article className="ah-service-card" key={number}>
                  <div className="ah-service-top"><span className="ah-service-icon"><Icon size={27} /></span><span className="ah-service-number">{number}</span></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <ul>{points.map(point => <li key={point}><CheckCircle2 size={16} />{point}</li>)}</ul>
                  <Link to="/academy/career-guidance" className="ah-card-link">Know more <ArrowRight size={17} /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* COURSES */}
        <section className="ah-section ah-courses" id="courses">
          <div className="ah-container">
            <div className="ah-courses-heading">
              <div><span className="ah-section-label">EXPLORE OUR PROGRAMS</span><h2>Find the skill that <em>fits you.</em></h2><p>Choose a learning path and start building your confidence.</p></div>
              <Link to="/academy/courses" className="ah-btn ah-btn-dark">View All Courses <ArrowRight size={17} /></Link>
            </div>
            <div className="ah-course-grid">
              {courses.map(({ icon: Icon, title, text, slug, tag }) => (
                <Link to={`/academy/courses/${slug}`} className="ah-course-card" key={slug}>
                  <div className="ah-course-card-top"><span className="ah-course-icon"><Icon size={23} /></span><span className="ah-course-tag">{tag}</span></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="ah-course-link">Explore course <ArrowRight size={16} /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* MISSION / VISION */}
        <section className="ah-section ah-purpose">
          <div className="ah-container">
            <div className="ah-section-heading ah-purpose-heading">
              <span className="ah-section-label">OUR PURPOSE</span>
              <h2>Learning with a <em>clear direction.</em></h2>
              <p>We want every learner to see a path from their first lesson to their next opportunity.</p>
            </div>
            <div className="ah-purpose-grid">
              <article className="ah-purpose-card ah-mission"><span className="ah-purpose-icon"><Target size={26} /></span><span className="ah-purpose-overline">OUR MISSION</span><h3>Make practical learning accessible.</h3><p>Our mission is to provide accessible, relevant and practical education that builds confidence, strengthens professional abilities and helps learners prepare for real-world opportunities.</p></article>
              <article className="ah-purpose-card ah-vision"><span className="ah-purpose-icon"><Globe size={26} /></span><span className="ah-purpose-overline">OUR VISION</span><h3>Empower a future-ready generation.</h3><p>Our vision is to become a trusted learning destination where people can continuously develop their skills, adapt to change and create meaningful career opportunities.</p></article>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="ah-cta">
          <div className="ah-container ah-cta-inner">
            <div><span className="ah-section-label">YOUR FUTURE IS A SKILL AWAY</span><h2>Ready to take your<br /><em>next big step?</em></h2><p>Explore our courses and find the right place to begin.</p></div>
            <div className="ah-cta-actions"><Link to="/academy/courses" className="ah-btn ah-btn-orange">Start Learning <ArrowRight size={18} /></Link><a href="https://wa.me/918512074075" target="_blank" rel="noreferrer" className="ah-btn ah-btn-outline"><MessageCircle size={18} /> Talk to Our Team</a></div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AcademyHome;
