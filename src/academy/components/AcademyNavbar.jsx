
import { Link } from "react-router-dom";
import { useAcademyInquiry } from "./useAcademyInquiry.js";
import "./styles/AcademyNavbar.css";

function AcademyNavbar() {
  const { openInquiry } = useAcademyInquiry();

  return (
    <>
      <nav className="academy-navbar">
        <div className="academy-logo">
          AI Orbit <span>Academy</span>
        </div>

        <div className="academy-menu">
          <Link to="/">Main Home</Link>
          <Link to="/academy">Home</Link>
          <Link to="/academy/courses">Courses</Link>
          <Link to="/academy/career-guidance">Career Guidance</Link>
          <button type="button" className="academy-menu-button" onClick={openInquiry}>
            Inquiry
          </button>
        </div>

        <Link to="/academy/counselling" className="academy-btn">
          Free Counselling
        </Link>
      </nav>
    </>
  );
}

export default AcademyNavbar;
