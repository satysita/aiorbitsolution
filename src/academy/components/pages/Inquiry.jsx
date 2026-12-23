import { useEffect } from "react";
import { useAcademyInquiry } from "../useAcademyInquiry.js";

function Inquiry() {
  const { openInquiry } = useAcademyInquiry();

  useEffect(() => {
    openInquiry();
  }, [openInquiry]);

  return (
    <main className="course-not-found">
      <span className="course-small-heading">AI ORBIT ACADEMY</span>
      <h1>Inquiry</h1>
      <p>Send us your question and explore the right course for your future.</p>
    </main>
  );
}

export default Inquiry;
