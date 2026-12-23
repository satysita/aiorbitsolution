import React from "react";
import { Link } from "react-router-dom";
import "../styles/AcademyNavbar.css";

const courses = [
  {
    icon: "💻",
    title: "Website Designing",
    description: "Learn HTML, CSS, Responsive Design, UI/UX and Figma.",
    duration: "2 Months",
    slug: "website-designing",
  },
  {
    icon: "⚡",
    title: "Web Development",
    description: "Learn JavaScript, React, WordPress and Live Projects.",
    duration: "4 Months",
    slug: "web-development",
  },
  {
    icon: "🎨",
    title: "Graphic Designing",
    description: "Learn Canva, Photoshop, Logo, Banner and Social Media Design.",
    duration: "3 Months",
    slug: "graphic-designing",
  },
  {
    icon: "📈",
    title: "Digital Marketing",
    description: "Learn SEO, Google Ads, Meta Ads and Social Media Marketing.",
    duration: "3 Months",
    slug: "digital-marketing",
  },
  {
    icon: "👔",
    title: "HR Professional Training",
    description: "Learn Recruitment, Resume Screening, HR Operations and Payroll Basics.",
    duration: "3 Months",
    slug: "hr-training",
  },
  {
    icon: "🖥️",
    title: "Basic Computer Course",
    description: "Learn Computer Fundamentals, MS Word, Excel, PowerPoint, Internet and Email.",
    duration: "3 Months",
    slug: "basic-computer",
  },
  {
    icon: "🗣️",
    title: "Spoken English Course",
    description: "Improve English Speaking, Grammar, Vocabulary, Communication and Interview Skills.",
    duration: "3 Months",
    slug: "spoken-english",
  },
];

const benefits = [
  {
    icon: "🎯",
    title: "Practical Training",
    description: "Learn through practical exercises and real-world projects.",
  },
  {
    icon: "👨‍🏫",
    title: "Expert Guidance",
    description: "Get guidance to understand your skills and career opportunities.",
  },
  {
    icon: "💼",
    title: "Career Focused",
    description: "Develop skills that help you prepare for jobs and freelancing.",
  },
  {
    icon: "🌐",
    title: "Online Learning",
    description: "Learn online with flexible access to training sessions.",
  },
  {
    icon: "🤝",
    title: "Free Career Counselling",
    description: "Get initial career guidance without any counselling fee.",
  },
  {
    icon: "🚀",
    title: "Future Ready Skills",
    description: "Explore modern digital skills and prepare for new opportunities.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Choose Your Course",
    description: "Explore our courses and select the skills you want to learn.",
  },
  {
    number: "02",
    title: "Enquire & Connect",
    description: "Contact our team to understand course details and batch options.",
  },
  {
    number: "03",
    title: "Start Training",
    description: "Join online training sessions and learn through practical exercises.",
  },
  {
    number: "04",
    title: "Build Your Future",
    description: "Complete your learning journey and prepare for career opportunities.",
  },
];

function AcademyHome() {
  return (
    <>
      <main className="academy-home">
        {/* Hero Section */}
        <section className="academy-hero" id="academy-home">
          <div className="academy-hero-content">
            <span className="academy-tag">
              LEARN • GROW • BUILD YOUR FUTURE
            </span>

            <h1>
              Build Your Skills.
              <br />
              Shape Your <span>Future.</span>
            </h1>

            <p>
              Learn industry-ready skills, explore career opportunities,
              and get expert guidance to achieve your professional goals.
            </p>

            <div className="academy-hero-buttons">
              <Link to="/academy/courses" className="academy-primary-btn">
                Explore Courses
              </Link>

              <Link to="/academy/counselling" className="academy-secondary-btn">
                Free Career Counselling
              </Link>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="academy-intro">
          <h2>Welcome to AI Orbit Academy</h2>
          <p>
            We help students and professionals learn practical skills,
            understand career opportunities, and prepare for a better future.
          </p>
        </section>

        {/* Popular Courses */}
        <section className="academy-courses" id="courses">
          <div className="academy-section-heading">
            <span>OUR TRAINING PROGRAMS</span>
            <h2>Explore Our Popular Courses</h2>
            <p>
              Learn practical skills and prepare yourself for exciting career
              opportunities.
            </p>
          </div>

          <div className="academy-course-grid">
            {courses.map((course) => (
              <article className="academy-course-card" key={course.slug}>
                <div className="course-icon" aria-hidden="true">
                  {course.icon}
                </div>

                <h3>{course.title}</h3>
                <p>{course.description}</p>

                <span>Duration: {course.duration}</span>

                <Link to={`/academy/courses/${course.slug}`}>
                  Explore Course <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="academy-why">
          <div className="academy-section-heading">
            <span>WHY CHOOSE AI ORBIT ACADEMY</span>
            <h2>Learn Skills That Build Your Future</h2>
            <p>
              Our focus is on practical learning, career development and
              real-world skills.
            </p>
          </div>

          <div className="academy-why-grid">
            {benefits.map((benefit) => (
              <article className="academy-why-card" key={benefit.title}>
                <div className="why-icon" aria-hidden="true">
                  {benefit.icon}
                </div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Services */}
        <section className="academy-services">
          <article className="academy-service-card">
            <h3>Professional Courses</h3>
            <p>Learn practical skills through structured online training.</p>
          </article>

          <article className="academy-service-card">
            <h3>Career Guidance</h3>
            <p>Understand your interests and explore suitable career paths.</p>
          </article>

          <article className="academy-service-card">
            <h3>Student Counselling</h3>
            <p>Get free guidance for your education and career decisions.</p>
          </article>
        </section>

        {/* Learning Process */}
        <section className="academy-process">
          <div className="academy-section-heading">
            <span>YOUR LEARNING JOURNEY</span>
            <h2>Start Learning in 4 Simple Steps</h2>
            <p>
              A simple and guided process to help you start your learning
              journey.
            </p>
          </div>

          <div className="academy-process-grid">
            {processSteps.map((step) => (
              <article className="academy-process-card" key={step.number}>
                <div className="process-number">{step.number}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default AcademyHome;