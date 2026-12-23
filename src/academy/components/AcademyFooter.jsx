import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { academyInfo } from "../data/academyInfo.js";
import { useAcademyInquiry } from "./useAcademyInquiry.js";
import "./styles/AcademyFooter.css";

const courses = [
  ["Website Designing", "website-designing"],
  ["Web Development", "web-development"],
  ["Graphic Designing", "graphic-designing"],
  ["Digital Marketing", "digital-marketing"],
  ["HR Training", "hr-training"],
  ["Basic Computer", "basic-computer"],
  ["Spoken English", "spoken-english"],
];
const currentYear = new Date().getFullYear();

function AcademyFooter() {
  const { openInquiry } = useAcademyInquiry();
  const whatsappMessage = encodeURIComponent(
    "Hello AI Orbit Academy, I would like to know more about your courses."
  );

  return (
    <footer className="academy-footer">
      <div className="academy-footer-main">
        <div className="academy-footer-grid">
          <div className="academy-footer-column academy-footer-about">
            <Link to="/academy" className="academy-footer-brand" aria-label="AI Orbit Academy home">
              <img src={academyInfo.logo} alt="" />
              <div>
                <strong>AI Orbit</strong>
                <span>Academy</span>
              </div>
            </Link>
            <p>
              Build practical skills, explore career opportunities and prepare for a
              stronger future with industry-focused Academy training.
            </p>
            <Link to="/academy" className="academy-footer-explore">
              Explore Academy <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="academy-footer-column">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/academy">Home</Link></li>
              <li><Link to="/academy/courses">All Courses</Link></li>
              <li><Link to="/academy/career-guidance">Career Guidance</Link></li>
              <li>
                <button type="button" onClick={openInquiry}>Inquiry</button>
              </li>
              <li><Link to="/academy#academy-home">About Us</Link></li>
            </ul>
          </div>

          <div className="academy-footer-column academy-footer-courses">
            <h3>All Courses</h3>
            <ul>
              {courses.map(([name, slug]) => (
                <li key={slug}>
                  <Link to={`/academy/courses/${slug}`}>{name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="academy-footer-column academy-footer-contact">
            <h3>Contact Information</h3>
            <a href={`tel:${academyInfo.phoneTel}`}>
              <Phone size={17} aria-hidden="true" />
              <span>{academyInfo.phoneDisplay}</span>
            </a>
            <a
              href={`https://wa.me/${academyInfo.whatsapp}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
            <a href={`mailto:${academyInfo.email}`}>
              <Mail size={17} aria-hidden="true" />
              <span>{academyInfo.email}</span>
            </a>
            <div className="academy-footer-location">
              <MapPin size={17} aria-hidden="true" />
              <span>Serving Across India</span>
            </div>
            <button type="button" className="academy-footer-cta" onClick={openInquiry}>
              Contact / Inquiry <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="academy-footer-bottom">
        <p>Copyright © {currentYear} <strong>AI Orbit Academy</strong>. All Rights Reserved.</p>
        <button
          type="button"
          className="academy-footer-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
}

export default AcademyFooter;
