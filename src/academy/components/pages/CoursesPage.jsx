import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock3,
  Code2,
  Compass,
  GraduationCap,
  Handshake,
  Laptop,
  Lightbulb,
  Megaphone,
  MessageCircle,
  Monitor,
  Palette,
  Rocket,
  Search,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import coursesData from "../data/coursesData.js";
import "../styles/CoursesPage.css";

const courseCategories = {
  "website-designing": "Creative",
  "web-development": "Technology",
  "graphic-designing": "Creative",
  "digital-marketing": "Business",
  "hr-training": "Business",
  "basic-computer": "Essentials",
  "spoken-english": "Communication",
};

const courseIcons = {
  "website-designing": Laptop,
  "web-development": Code2,
  "graphic-designing": Palette,
  "digital-marketing": Megaphone,
  "hr-training": BriefcaseBusiness,
  "basic-computer": Monitor,
  "spoken-english": MessageCircle,
};

const careerOptions = [
  {
    icon: Laptop,
    title: "Website Design",
    roles: "Web Designer · UI Design Assistant",
    text: "Explore visual design, responsive layouts and user experience foundations.",
  },
  {
    icon: Code2,
    title: "Web Development",
    roles: "Frontend Developer Trainee · Web Developer",
    text: "Build a foundation in creating websites and interactive web experiences.",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    roles: "Graphic Designer · Creative Assistant",
    text: "Develop visual communication and creative production skills.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    roles: "SEO Assistant · Social Media Coordinator",
    text: "Learn how brands use search, content and social channels to connect.",
  },
  {
    icon: BriefcaseBusiness,
    title: "HR & Administration",
    roles: "HR Assistant · Recruitment Coordinator",
    text: "Understand recruitment, communication and day-to-day HR operations.",
  },
  {
    icon: Monitor,
    title: "Computer & Office Skills",
    roles: "Office Assistant · Computer Operator",
    text: "Build confidence with everyday computer tasks and productivity tools.",
  },
  {
    icon: MessageCircle,
    title: "Communication",
    roles: "Customer Support · Front Desk Assistant",
    text: "Build confidence in spoken English and professional conversations.",
  },
];

const learningFeatures = [
  { icon: Target, title: "Industry-Relevant Skills", text: "Study practical topics aligned with each course and its learning goals." },
  { icon: CheckCircle2, title: "Live Practical Assignments", text: "Reinforce new concepts through guided activities and regular practice." },
  { icon: Rocket, title: "Real-World Projects", text: "Apply your learning by working through relevant project exercises." },
  { icon: Monitor, title: "Software & Tools Training", text: "Get familiar with commonly used tools included in your selected course." },
  { icon: BookOpen, title: "Portfolio Development", text: "Collect and present selected work that reflects your developing skills." },
  { icon: Handshake, title: "Professional Guidance", text: "Get support as you explore learning goals and possible next steps." },
];

const learningSteps = [
  { title: "Discover", text: "Explore your interests, strengths and learning goals.", icon: Compass },
  { title: "Learn", text: "Build knowledge through a structured course.", icon: BookOpen },
  { title: "Practice", text: "Strengthen your skills with guided exercises.", icon: CheckCircle2 },
  { title: "Build Projects", text: "Put your learning into practice with projects.", icon: Laptop },
  { title: "Career Growth", text: "Prepare for opportunities and keep developing.", icon: TrendingUpIcon },
];

const academyBenefits = [
  { icon: Award, title: "12+ Years Training Experience", text: "A learning approach shaped by years of training experience." },
  { icon: Laptop, title: "Practical Learning", text: "Learn concepts and reinforce them through hands-on activities." },
  { icon: Users, title: "Expert Guidance", text: "Get guidance to help you understand your course and progress." },
  { icon: Handshake, title: "Career Support", text: "Explore next steps with career-focused guidance." },
  { icon: Target, title: "Industry-Relevant Curriculum", text: "Follow course content designed around practical skill development." },
  { icon: Lightbulb, title: "Beginner-Friendly Training", text: "Start learning with foundations and progress at a steady pace." },
];

const faqs = [
  {
    question: "How long do the courses take?",
    answer: "Course durations vary by program. You can see the listed duration on each course card and find further details on its course page. Ask the Academy team about current schedules.",
  },
  {
    question: "Do I need prior experience to enrol?",
    answer: "Many programs are suitable for beginners. Check the eligibility details on the course page, or contact the team if you are unsure which course fits your experience.",
  },
  {
    question: "Will I get practical training?",
    answer: "Courses include practical exercises and project-based learning as described in each course syllabus. The exact activities vary by course.",
  },
  {
    question: "Is a certificate included?",
    answer: "Please enquire with the Academy team about certificate availability and the terms for your chosen course before enrolling.",
  },
  {
    question: "How can I ask about admission?",
    answer: "Use the Inquiry option in the Academy navigation or choose Enquire Now on a course card to contact the Academy team through WhatsApp.",
  },
  {
    question: "Can I get help choosing a course?",
    answer: "Yes. Visit Career Guidance or send an inquiry with your interests and learning goals to discuss possible course options.",
  },
];

function TrendingUpIcon(props) {
  return <ArrowUpRight {...props} />;
}

const courses = Object.entries(coursesData).map(([slug, course], index) => ({
  ...course,
  slug,
  icon: courseIcons[slug] || GraduationCap,
  category: courseCategories[slug] || "Other",
  number: String(index + 1).padStart(2, "0"),
  skills: Array.isArray(course.modules) ? course.modules.slice(0, 3) : [],
}));

const categories = ["All Courses", ...new Set(courses.map((course) => course.category))];

export default function CoursesPage() {
  const [activeCategory, setActiveCategory] = useState("All Courses");
  const [search, setSearch] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  const visibleCourses = useMemo(() => {
    const term = search.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesCategory =
        activeCategory === "All Courses" || course.category === activeCategory;
      const searchableContent = [
        course.title,
        course.description,
        course.category,
        ...(course.modules || []),
        ...(course.objectives || []),
      ].join(" ").toLowerCase();
      return matchesCategory && (!term || searchableContent.includes(term));
    });
  }, [activeCategory, search]);

  return (
    <div className="academy-courses-page">
      <main>
        <section className="cp-hero">
          <div className="cp-hero-glow cp-glow-left" />
          <div className="cp-hero-glow cp-glow-right" />
          <div className="cp-container cp-hero-layout">
            <div className="cp-hero-copy">
              <span className="cp-eyebrow"><span /> THE AI ORBIT ACADEMY COURSE COLLECTION</span>
              <h1>Choose Your Course.<br /><em>Build Your Future.</em></h1>
              <p>
                Explore practical learning paths in digital, creative and
                professional skills. Choose a course that fits your interests,
                build your knowledge and take your next step with confidence.
              </p>
              <div className="cp-hero-actions">
                <a href="#course-library" className="cp-button cp-button-primary">
                  Explore Courses <ArrowRight size={18} />
                </a>
                <Link to="/academy/career-guidance" className="cp-button cp-button-outline">
                  Find Your Direction
                </Link>
              </div>
              <div className="cp-hero-stats">
                <div className="cp-experience-mark"><Award size={21} /></div>
                <div><strong>12+ Years</strong><span>Training Experience</span></div>
                <span className="cp-stat-divider" />
                <div><strong>{courses.length} Courses</strong><span>Practical learning paths</span></div>
              </div>
            </div>

            <div className="cp-hero-art" aria-label="Illustration of a learning journey from discovery to growth">
              <div className="cp-art-halo cp-art-halo-one" />
              <div className="cp-art-halo cp-art-halo-two" />
              <div className="cp-art-orbit" />
              <div className="cp-art-core">
                <span className="cp-art-cap"><GraduationCap size={43} /></span>
                <strong>Learn with<br />purpose.</strong>
                <small>Build one skill at a time</small>
              </div>
              <div className="cp-art-path cp-art-path-one">
                <span className="cp-art-path-icon"><Code2 size={19} /></span>
                <span><b>Digital Skills</b><small>Explore new ideas</small></span>
              </div>
              <div className="cp-art-path cp-art-path-two">
                <span className="cp-art-path-icon"><Palette size={19} /></span>
                <span><b>Creative Practice</b><small>Make your learning real</small></span>
              </div>
              <div className="cp-art-badge"><Sparkles size={15} /> YOUR NEXT CHAPTER</div>
              <span className="cp-art-spark cp-spark-one">✦</span>
              <span className="cp-art-spark cp-spark-two">✧</span>
            </div>
          </div>
          <div className="cp-hero-ribbon">
            <span>DISCOVER</span><i /><span>LEARN</span><i /><span>PRACTICE</span><i /><span>GROW</span>
          </div>
        </section>

        <section className="cp-library" id="course-library">
          <div className="cp-container">
            <div className="cp-section-heading cp-library-heading">
              <div>
                <span className="cp-kicker">FIND YOUR LEARNING PATH</span>
                <h2>Explore all <em>{courses.length} courses.</em></h2>
                <p>Search by course or explore an area that interests you.</p>
              </div>
              <div className="cp-course-count">
                <strong>{visibleCourses.length}</strong>
                <span>of {courses.length} courses shown</span>
              </div>
            </div>

            <div className="cp-course-tools">
              <div className="cp-category-list" role="group" aria-label="Filter courses by category">
                {categories.map((category) => (
                  <button
                    type="button"
                    key={category}
                    className={activeCategory === category ? "is-active" : ""}
                    aria-pressed={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <label className="cp-search">
                <Search size={18} aria-hidden="true" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search courses or skills"
                  aria-label="Search courses or skills"
                />
              </label>
            </div>

            {visibleCourses.length > 0 ? (
              <div className="cp-course-grid">
                {visibleCourses.map((course) => {
                  const Icon = course.icon;
                  return (
                    <article className="cp-course-card" key={course.slug}>
                      <div className="cp-card-topline">
                        <span className="cp-course-number">{course.number}</span>
                        <span className="cp-course-category">{course.category}</span>
                      </div>
                      <div className="cp-course-icon"><Icon size={27} strokeWidth={1.8} /></div>
                      <h3>{course.title}</h3>
                      <p className="cp-course-description">{course.description}</p>
                      <div className="cp-course-meta">
                        <span><Clock3 size={15} />{course.duration}</span>
                        <span><GraduationCap size={16} />{course.level}</span>
                      </div>
                      <div className="cp-skill-area">
                        <span className="cp-skill-heading">SKILLS COVERED</span>
                        <div className="cp-skill-tags">
                          {course.skills.map((skill) => (
                            <span key={skill}><Check size={12} />{skill}</span>
                          ))}
                        </div>
                      </div>
                      <div className="cp-course-actions">
                        <Link to={`/academy/courses/${course.slug}`} className="cp-details-link">
                          View Course Details <ArrowUpRight size={17} />
                        </Link>
                        <Link to="/academy/inquiry" className="cp-enquire-link">Enquire Now</Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="cp-empty-state">
                <Compass size={32} />
                <h3>No matching courses found</h3>
                <p>Try a different search term or category.</p>
                <button type="button" onClick={() => { setSearch(""); setActiveCategory("All Courses"); }}>
                  Show all courses
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="cp-learning">
          <div className="cp-container">
            <div className="cp-section-heading">
              <span className="cp-kicker">LEARN BY DOING</span>
              <h2>What will you <em>learn?</em></h2>
              <p>Build a foundation through useful concepts, guided practice and applied learning.</p>
            </div>
            <div className="cp-feature-grid">
              {learningFeatures.map(({ icon: Icon, title, text }, index) => (
                <article className="cp-feature-card" key={title}>
                  <span className="cp-feature-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="cp-feature-icon"><Icon size={23} /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cp-journey">
          <div className="cp-container">
            <div className="cp-section-heading">
              <span className="cp-kicker">YOUR LEARNING JOURNEY</span>
              <h2>One step at a time. <em>One skill at a time.</em></h2>
              <p>A supportive path from exploring your interests to preparing for what comes next.</p>
            </div>
            <div className="cp-journey-track">
              {learningSteps.map(({ title, text, icon: Icon }, index) => (
                <article className="cp-journey-step" key={title}>
                  <span className="cp-journey-node"><Icon size={21} /></span>
                  <span className="cp-journey-index">STEP {String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cp-why">
          <div className="cp-container">
            <div className="cp-section-heading">
              <span className="cp-kicker">A PLACE TO KEEP GROWING</span>
              <h2>Why choose <em>AI Orbit Academy?</em></h2>
            </div>
            <div className="cp-why-grid">
              {academyBenefits.map(({ icon: Icon, title, text }) => (
                <article className="cp-why-card" key={title}>
                  <span><Icon size={22} /></span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cp-careers">
          <div className="cp-container cp-careers-layout">
            <div className="cp-careers-intro">
              <span className="cp-kicker">EXPLORE WHAT’S POSSIBLE</span>
              <h2>Skills can open up <em>new directions.</em></h2>
              <p>
                Explore examples of directions connected to these learning areas.
                Career paths vary by person, experience and continued practice.
              </p>
              <Link to="/academy/career-guidance" className="cp-text-link">
                Explore Career Guidance <ArrowRight size={17} />
              </Link>
            </div>
            <div className="cp-career-list">
              {careerOptions.map(({ icon: Icon, title, roles, text }) => (
                <article className="cp-career-card" key={title}>
                  <span className="cp-career-icon"><Icon size={20} /></span>
                  <div>
                    <h3>{title}</h3>
                    <strong>{roles}</strong>
                    <p>{text}</p>
                  </div>
                  <ChevronRight className="cp-career-arrow" size={19} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cp-faq">
          <div className="cp-container cp-faq-layout">
            <div className="cp-faq-intro">
              <span className="cp-kicker">A FEW HELPFUL ANSWERS</span>
              <h2>Questions before you <em>begin?</em></h2>
              <p>Need more information? Send an inquiry and the Academy team can help.</p>
              <Link to="/academy/inquiry" className="cp-faq-cta">Ask a Question <ArrowUpRight size={17} /></Link>
            </div>
            <div className="cp-faq-list">
              {faqs.map(({ question, answer }, index) => {
                const isOpen = openFaq === index;
                const answerId = `course-faq-answer-${index}`;
                return (
                  <article className={`cp-faq-item ${isOpen ? "is-open" : ""}`} key={question}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      >
                        <span>{question}</span>
                        <ChevronDown size={19} />
                      </button>
                    </h3>
                    {isOpen && <p id={answerId}>{answer}</p>}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="cp-final-cta">
          <div className="cp-cta-orbit cp-cta-orbit-one" />
          <div className="cp-cta-orbit cp-cta-orbit-two" />
          <div className="cp-container cp-final-inner">
            <span className="cp-kicker">TAKE THE NEXT STEP</span>
            <h2>Your Future Starts With<br /><em>the Right Skills.</em></h2>
            <p>Explore a course, get guidance or ask the Academy team a question.</p>
            <div className="cp-final-actions">
              <a href="#course-library" className="cp-button cp-button-orange">Explore Courses <ArrowRight size={18} /></a>
              <Link to="/academy/career-guidance" className="cp-button cp-button-light">Get Career Guidance</Link>
              <a
                href="https://wa.me/918512074075?text=Hello%20AI%20Orbit%20Academy%2C%20I%20would%20like%20to%20enquire%20about%20courses."
                className="cp-button cp-button-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire on WhatsApp <MessageCircle size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
