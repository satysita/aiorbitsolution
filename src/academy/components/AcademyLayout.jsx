import { Outlet } from "react-router-dom";
import AcademyNavbar from "./AcademyNavbar.jsx";
import AcademyFooter from "./AcademyFooter.jsx";
import ApplyInquiryPopup from "./ApplyInquiryPopup.jsx";
import { AcademyInquiryProvider } from "./AcademyInquiryContext.jsx";
import { useAcademyInquiry } from "./useAcademyInquiry.js";

function AcademyLayoutContent() {
  const { isInquiryOpen, closeInquiry } = useAcademyInquiry();

  return (
    <>
      <AcademyNavbar />
      <Outlet />
      <AcademyFooter />
      <ApplyInquiryPopup
        isOpen={isInquiryOpen}
        onClose={closeInquiry}
        mode="inquiry"
      />
    </>
  );
}

function AcademyLayout() {
  return (
    <AcademyInquiryProvider>
      <AcademyLayoutContent />
    </AcademyInquiryProvider>
  );
}

export default AcademyLayout;
