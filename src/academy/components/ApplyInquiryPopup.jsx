import { useEffect } from "react";
import coursesData from "./data/coursesData.js";
import "../components/styles/CourseDetailPopup.css";

const WHATSAPP_NUMBER = "918512074075";

function getCourseTitle(selectedCourse) {
  if (!selectedCourse) return "";
  return coursesData[selectedCourse]?.title || selectedCourse;
}

function ApplyInquiryPopup({
  isOpen,
  onClose,
  mode = "inquiry",
  selectedCourse = "",
  defaultLearningMode = "Online",
}) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isInquiry = mode === "inquiry";
  const courseTitle = getCourseTitle(selectedCourse);

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const studentName = formData.get("studentName")?.toString().trim() || "";
    const mobile = formData.get("mobile")?.toString().trim() || "";
    const email = formData.get("email")?.toString().trim() || "";
    const courseSelection = formData.get("courseSelection")?.toString() || selectedCourse;
    const learningMode = formData.get("learningMode")?.toString() || defaultLearningMode;
    const inquiryMessage = formData.get("inquiryMessage")?.toString().trim() || "";

    if (!studentName || !mobile) return;
    if (isInquiry && !courseSelection) return;

    const courseName = getCourseTitle(courseSelection);
    const message = isInquiry
      ? `Hello AI Orbit Academy, I have an inquiry.\n\nName: ${studentName}\nMobile: ${mobile}\nEmail: ${email || "Not provided"}\nCourse: ${courseName}\nPreferred Learning Mode: ${learningMode}\nInquiry: ${inquiryMessage || "Not provided"}`
      : `Hello AI Orbit Academy, I want to apply for ${courseTitle}.\n\nName: ${studentName}\nMobile: ${mobile}\nEmail: ${email || "Not provided"}\nCourse: ${courseTitle}\nLearning Mode: ${learningMode}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
    onClose();
  };

  const closeFromOverlay = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div className="apply-modal-overlay" role="presentation" onMouseDown={closeFromOverlay}>
      <div className="apply-modal" role="dialog" aria-modal="true" aria-labelledby="apply-modal-title">
        <button
          type="button"
          className="apply-modal-close"
          aria-label="Close form"
          onClick={onClose}
        >
          ×
        </button>

        <div className="apply-modal-visual">
          <span className="apply-modal-eyebrow">AI ORBIT ACADEMY</span>
          <div className="apply-modal-orbit" aria-hidden="true"><span>✦</span></div>
          <h2>{isInquiry ? "Let's Talk About Your Future" : "Turn learning into opportunity."}</h2>
          <p>
            {isInquiry
              ? "Have a question? Send us your inquiry."
              : "Share your details and continue your course application through WhatsApp."}
          </p>
          <div className="apply-modal-course-chip">
            <span>{isInquiry ? "Explore course" : "Selected course"}</span>
            <strong>{isInquiry ? "Find the right learning path" : courseTitle}</strong>
          </div>
        </div>

        <div className="apply-modal-form-wrap">
          <span className="apply-modal-kicker">
            {isInquiry ? "ACADEMY INQUIRY" : "COURSE APPLICATION"}
          </span>
          <h3 id="apply-modal-title">
            {isInquiry ? "Let's talk" : "Apply for this course"}
          </h3>
          <p className="apply-modal-intro">
            {isInquiry
              ? "Share your details and preferred course. We will prepare a WhatsApp inquiry for you."
              : "Complete the form below. We will prepare a WhatsApp inquiry for you."}
          </p>

          <form className="apply-modal-form" onSubmit={handleSubmit}>
            <label>
              Full Name
              <input name="studentName" type="text" placeholder="Enter your name" required />
            </label>

            <label>
              Mobile Number
              <input
                name="mobile"
                type="tel"
                placeholder="Enter your mobile number"
                pattern="[6-9][0-9]{9}"
                title="Enter a 10-digit Indian mobile number"
                required
              />
            </label>

            <label>
              Email Address <span className="apply-optional">(optional)</span>
              <input name="email" type="email" placeholder="Enter your email" />
            </label>

            {isInquiry ? (
              <label>
                Course Selection
                <select name="courseSelection" defaultValue="" required>
                  <option value="" disabled>Select a course</option>
                  {Object.entries(coursesData).map(([slug, course]) => (
                    <option value={slug} key={slug}>{course.title}</option>
                  ))}
                </select>
              </label>
            ) : (
              <input type="hidden" name="courseSelection" value={selectedCourse} />
            )}

            <label>
              Preferred Learning Mode
              <select name="learningMode" defaultValue={isInquiry ? "Online" : defaultLearningMode}>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
                <option value="Hybrid">Hybrid</option>
                {isInquiry && <option value="Need Guidance">Need Guidance</option>}
              </select>
            </label>

            {isInquiry && (
              <label>
                Message / Inquiry <span className="apply-optional">(optional)</span>
                <textarea
                  name="inquiryMessage"
                  placeholder="Tell us what you would like to know"
                  rows="3"
                />
              </label>
            )}

            <button type="submit" className="apply-modal-submit">
              Continue on WhatsApp <span aria-hidden="true">→</span>
            </button>
            <p className="apply-modal-note">
              Your details are sent only through WhatsApp after you submit.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ApplyInquiryPopup;
