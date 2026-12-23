import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import coursesData from "../data/coursesData.js";
import ApplyInquiryPopup from "../ApplyInquiryPopup.jsx";
import "../styles/CourseDetail.css";
import "../styles/CourseDetailPopup.css";

const WHATSAPP_NUMBER = "918512074075";

const brochureFiles = {
  "website-designing": "/course-pdfs/AI_Orbit_Academy_website-designing_Brochure.pdf",
  "web-development": "/course-pdfs/AI_Orbit_Academy_web-development_Brochure.pdf",
  "graphic-designing": "/course-pdfs/AI_Orbit_Academy_graphic-designing_Brochure.pdf",
  "digital-marketing": "/course-pdfs/AI_Orbit_Academy_digital-marketing_Brochure.pdf",
  "hr-training": "/course-pdfs/AI_Orbit_Academy_hr-training_Brochure.pdf",
  "basic-computer": "/course-pdfs/AI_Orbit_Academy_basic-computer_Brochure.pdf",
  "spoken-english": "/course-pdfs/AI_Orbit_Academy_spoken-english_Brochure.pdf",
};

function CourseDetail() {
  const { slug } = useParams();
  const [isApplyPopupOpen, setIsApplyPopupOpen] = useState(false);
  const course = coursesData?.[slug];
  const courseTitle = course?.title || "Professional Course";

  if (!course) {
    return (
      <>
        <main className="course-not-found">
          <span className="course-small-heading">AI ORBIT ACADEMY</span>
          <h1>Course Not Found</h1>
          <p>Sorry, this course is currently unavailable. Please explore our other training programs.</p>
          <Link to="/academy" className="course-main-btn">Back to Academy</Link>
          <Link to="/academy/courses">Explore All Courses</Link>
        </main>
      </>
    );
  }

  const modules = Array.isArray(course.modules) ? course.modules : [];
  const benefits = Array.isArray(course.benefits) ? course.benefits : [];
  const projects = Array.isArray(course.projects) ? course.projects : [];
  const duration = course.duration || "Contact for Details";
  const fee = course.fee || "Contact for Fee";
  const mode = course.mode || "Online";
  const brochurePath = course.pdf || brochureFiles[slug];
  const whatsappMessage = encodeURIComponent(
    `Hello AI Orbit Academy, I want details about ${courseTitle}.`
  );

  return (
    <>
      <main className="course-detail-page">
        <section className="course-detail-hero">
          <div className="course-hero-inner">
            <nav className="course-breadcrumb" aria-label="Breadcrumb">
              <Link to="/academy">Home</Link><span>/</span>
              <Link to="/academy/courses">Courses</Link><span>/</span>
              <span aria-current="page">{courseTitle}</span>
            </nav>
            <span className="course-label">AI ORBIT ACADEMY</span>
            <h1>{courseTitle}</h1>
            <p className="course-subtitle">
              {course.subtitle || "Develop practical skills and prepare for exciting career opportunities."}
            </p>
            <div className="course-meta">
              <div className="course-meta-item"><span>COURSE DURATION</span><strong>{duration}</strong></div>
              <div className="course-meta-item"><span>COURSE FEE</span><strong>{fee}</strong></div>
              <div className="course-meta-item"><span>LEARNING MODE</span><strong>{mode}</strong></div>
            </div>
            <div className="course-hero-actions">
              <button type="button" className="course-main-btn" onClick={() => setIsApplyPopupOpen(true)}>
                Apply Now
              </button>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="course-whatsapp-btn"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </section>

        <section className="course-detail-layout">
          <div className="course-main-content">
            <section className="course-content-card">
              <span className="course-small-heading">OVERVIEW</span>
              <h2>About This Course</h2>
              <p>{course.description || "Contact AI Orbit Academy to learn more about this training program."}</p>
            </section>

            <section className="course-content-card">
              <span className="course-small-heading">WHAT YOU WILL LEARN</span>
              <h2>Course Syllabus</h2>
              {modules.length > 0 ? (
                <div className="course-module-list">
                  {modules.map((module, index) => {
                    const moduleTitle = typeof module === "string" ? module : module?.title || "Learning Module";
                    return (
                      <div className="course-module" key={`${slug}-module-${index}`}>
                        <span className="module-number">{String(index + 1).padStart(2, "0")}</span>
                        <div>
                          <h3>{moduleTitle}</h3>
                          {typeof module === "object" && module?.description && <p>{module.description}</p>}
                        </div>
                        <span className="module-check" aria-hidden="true">✓</span>
                      </div>
                    );
                  })}
                </div>
              ) : <p>Course syllabus will be updated soon.</p>}
            </section>

            {projects.length > 0 && (
              <section className="course-content-card">
                <span className="course-small-heading">PRACTICAL LEARNING</span>
                <h2>Practical Projects</h2>
                <ul className="course-project-list">
                  {projects.map((project, index) => <li key={`${slug}-project-${index}`}>{project}</li>)}
                </ul>
              </section>
            )}

            <section className="course-content-card">
              <span className="course-small-heading">YOUR OUTCOMES</span>
              <h2>What You Will Gain</h2>
              {benefits.length > 0 ? (
                <div className="course-benefit-grid">
                  {benefits.map((benefit, index) => (
                    <div className="course-benefit" key={`${slug}-benefit-${index}`}>
                      <span aria-hidden="true">✓</span><p>{benefit}</p>
                    </div>
                  ))}
                </div>
              ) : <p>Course benefits will be updated soon.</p>}
            </section>

            <section className="course-content-card">
              <span className="course-small-heading">WHO CAN JOIN?</span>
              <h2>Who Should Enrol?</h2>
              <p>{course.eligibility || "Students, beginners and working professionals interested in learning this skill can enquire about the course."}</p>
            </section>
          </div>

          <aside className="course-detail-sidebar">
            <div className="course-sidebar-card">
              <span className="course-small-heading">START YOUR JOURNEY</span>
              <h2>Ready to Learn?</h2>
              <p>Take the next step towards learning new skills with AI Orbit Academy.</p>
              <div className="sidebar-info"><span>Course</span><strong>{courseTitle}</strong></div>
              <div className="sidebar-info"><span>Duration</span><strong>{duration}</strong></div>
              <div className="sidebar-info"><span>Fee</span><strong>{fee}</strong></div>
              <button type="button" className="sidebar-apply-btn" onClick={() => setIsApplyPopupOpen(true)}>
                Apply for This Course
              </button>
              <a href={`tel:+${WHATSAPP_NUMBER}`} className="sidebar-call-btn">Call: 8512074075</a>
            </div>
            <div className="course-help-card">
              <h3>Need Career Guidance?</h3>
              <p>Get free initial career guidance before choosing a course.</p>
              <Link to="/academy/counselling">Get Free Counselling</Link>
            </div>
          </aside>
        </section>

        {brochurePath && (
          <section className="course-brochure-section" aria-labelledby="course-brochure-heading">
            <div className="course-brochure-heading">
              <div>
                <span className="course-small-heading">COURSE BROCHURE</span>
                <h2 id="course-brochure-heading">Download Course Details</h2>
                <p>View or download the complete brochure for this course.</p>
              </div>
              <div className="course-brochure-buttons">
                <a href={brochurePath} target="_blank" rel="noopener noreferrer">View Brochure</a>
                <a href={brochurePath} download>Download PDF</a>
              </div>
            </div>
            <div className="course-pdf-viewer">
              <iframe src={brochurePath} title={`${courseTitle} Brochure`} />
            </div>
            <p className="course-pdf-fallback">
              If the brochure does not display, <a href={brochurePath} target="_blank" rel="noopener noreferrer">open it here</a>.
            </p>
          </section>
        )}

        <section className="course-bottom-cta">
          <h2>Ready to Build Your Future?</h2>
          <p>Explore your learning opportunities with AI Orbit Academy.</p>
          <Link to="/academy/courses">Explore More Courses</Link>
        </section>
      </main>

      <ApplyInquiryPopup
        isOpen={isApplyPopupOpen}
        onClose={() => setIsApplyPopupOpen(false)}
        mode="apply"
        selectedCourse={slug}
        defaultLearningMode={mode}
      />
    </>
  );
}

export default CourseDetail;
